package eu.mixmaster365.twa;

import android.os.Bundle;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.google.androidbrowserhelper.playbilling.digitalgoods.DigitalGoodsCallback;
import com.google.androidbrowserhelper.playbilling.digitalgoods.DigitalGoodsRequestHandler;
import com.google.androidbrowserhelper.playbilling.digitalgoods.ListPurchasesCall;

public class DelegationService extends
        com.google.androidbrowserhelper.trusted.DelegationService {
    @Override
    public void onCreate() {
        super.onCreate();
        registerExtraCommandHandler(new DigitalGoodsRequestHandler(getApplicationContext()) {
            @Override
            public boolean handle(@NonNull String commandName, @NonNull Bundle args,
                    @Nullable DigitalGoodsCallback callback) {
                if (ListPurchasesCall.COMMAND_NAME.equals(commandName)) {
                    PurchaseAcknowledger.get(getApplicationContext()).run();
                }
                return super.handle(commandName, args, callback);
            }
        });
    }
}
