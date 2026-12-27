package eu.mixmaster365.twa;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.widget.Toast;

import androidx.annotation.NonNull;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryPurchasesParams;

import java.util.List;

/**
 * Acknowledges every paid purchase that Google Play still reports as unacknowledged.
 *
 * Google refunds a purchase that nobody acknowledges within three days. The web page cannot do it:
 * Chrome's Digital Goods API v2 has no acknowledge(), and the Android Browser Helper only passes the
 * purchase token on. So the app asks Google Play itself: when its process starts, when it is opened,
 * after the payment screen closes and whenever the page lists the purchases. That also covers
 * purchases made with older versions.
 *
 * All methods run on the main thread.
 */
final class PurchaseAcknowledger {
    private static final String TAG = "PurchaseAck";
    private static final String PREFS = "purchase_ack";
    private static final String KEY_FAILED = "failed";
    private static final long[] RETRY_MS = {3_000, 15_000, 60_000};

    private static PurchaseAcknowledger sInstance;

    private final Context mContext;
    private final SharedPreferences mPrefs;
    private final Handler mHandler = new Handler(Looper.getMainLooper());
    private final BillingClient mClient;
    private final Runnable mRetry = this::start;
    private boolean mRunning;
    private boolean mAgain;
    private int mAttempt;

    static PurchaseAcknowledger get(Context context) {
        if (sInstance == null) sInstance = new PurchaseAcknowledger(context.getApplicationContext());
        return sInstance;
    }

    private PurchaseAcknowledger(Context context) {
        mContext = context;
        mPrefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        mClient = BillingClient.newBuilder(context)
                .setListener((result, purchases) -> { })
                .enablePendingPurchases(
                        PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .build();
    }

    /** Safe to call from any thread and as often as needed. */
    void run() {
        mHandler.post(() -> {
            mAttempt = 0;
            mHandler.removeCallbacks(mRetry);
            start();
        });
    }

    /** Tells the person if a purchase could not be confirmed the last time the app was open. */
    void warnIfFailedBefore() {
        if (mPrefs.getBoolean(KEY_FAILED, false)) {
            Toast.makeText(mContext, R.string.purchase_not_confirmed, Toast.LENGTH_LONG).show();
        }
    }

    private void start() {
        if (mRunning) {
            mAgain = true;
            return;
        }
        mRunning = true;
        if (mClient.isReady()) {
            query();
            return;
        }
        mClient.startConnection(new BillingClientStateListener() {
            private boolean mAnswered;

            @Override
            public void onBillingSetupFinished(@NonNull BillingResult result) {
                mHandler.post(() -> {
                    if (mAnswered) return;
                    mAnswered = true;
                    if (ok(result)) query(); else finish(false, "connect", result, false);
                });
            }

            @Override
            public void onBillingServiceDisconnected() {
                mHandler.post(() -> {
                    if (mAnswered) return;
                    mAnswered = true;
                    finish(false, "disconnected", null, false);
                });
            }
        });
    }

    private void query() {
        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP).build();
        mClient.queryPurchasesAsync(params, (result, purchases) -> mHandler.post(() -> {
            if (ok(result)) acknowledgeNext(purchases, 0, true, null);
            else finish(false, "query", result, false);
        }));
    }

    private void acknowledgeNext(List<Purchase> purchases, int index, boolean allOk,
            BillingResult lastError) {
        for (int i = index; i < purchases.size(); i++) {
            Purchase purchase = purchases.get(i);
            // A pending payment (cash, bank) must not be acknowledged; its three days start once paid.
            if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED
                    || purchase.isAcknowledged()) {
                continue;
            }
            final int next = i + 1;
            AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder()
                    .setPurchaseToken(purchase.getPurchaseToken()).build();
            mClient.acknowledgePurchase(params, result -> mHandler.post(() -> {
                Log.i(TAG, "acknowledge " + purchase.getProducts() + ": " + result);
                boolean good = ok(result);
                acknowledgeNext(purchases, next, allOk && good, good ? lastError : result);
            }));
            return;
        }
        finish(allOk, "acknowledge", lastError, true);
    }

    /** @param purchaseSeen true when a paid purchase is known to be left unacknowledged on failure. */
    private void finish(boolean success, String step, BillingResult result, boolean purchaseSeen) {
        mRunning = false;
        if (success) {
            mPrefs.edit().putBoolean(KEY_FAILED, false).apply();
            mAttempt = 0;
        } else {
            Log.w(TAG, step + " failed: " + result);
            if (purchaseSeen) mPrefs.edit().putBoolean(KEY_FAILED, true).apply();
        }
        if (mAgain) {
            mAgain = false;
            start();
        } else if (!success && mAttempt < RETRY_MS.length) {
            mHandler.postDelayed(mRetry, RETRY_MS[mAttempt++]);
        }
    }

    private static boolean ok(BillingResult result) {
        return result.getResponseCode() == BillingClient.BillingResponseCode.OK;
    }
}
