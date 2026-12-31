// 31 days alcohol-free: one drink a day, one shopping list a week. Days 1-3 are free.
(function () {
    const KEY = 'mock365-plan31', FREE_DAYS = 3, TOTAL = 31;
    // Mocktail ids, chosen so that every week needs few products (2 syrups a week, 3 in the last ten days)
    const DAYS = [322,13,17,321,362,189,163, 79,245,356,218,329,332,26, 27,241,183,149,78,168,334,
                  21,100,308,6,15,244,75,96,214,247];
    const WEEKS = [[1,7],[8,14],[15,21],[22,28],[29,31]];
    const TXT = {
        bg: { title:'31 дни без алкохол', lead:'По една напитка на ден и по един списък за пазар на седмица.', free:'Първите 3 дни са безплатни',
              see:'Виж плана', start_today:'Започни днес', start_jan:'Започни на 1&nbsp;януари', waiting:'Започваш на 1&nbsp;януари',
              waiting_sub:'Можеш да напазаруваш отсега.', day:'Ден {n} от 31', count:'{n} от 31 дни без алкохол', count_one:'1 от 31 дни без алкохол', count_zero:'Първият ден е пред теб',
              mark:'Днес беше без алкохол', marked:'Отбелязано ✓', recipe:'Виж рецептата', open:'Отвори плана',
              missed:'Пропуснат ден не разваля нищо. Продължаваш от днес.',
              list:'Списък за пазар: дни {a}-{b}', list_sub:'{n} продукта', list_title:'Дни {a}-{b}', list_add:'Добави в моя списък', garnish:'Плодове и мента за украса', ice:'Лед', tip:'Сиропите стават и вкъщи: свари 200 мл вода с 200 г захар и подправката за 5 минути, прецеди и дръж в хладилник до 2 седмици.',
              days:'Всички дни', pay_title:'Продължи до ден 31', p1:'Рецептите за всичките 31 дни', p2:'Списък за пазар за всяка седмица', p3:'И всички 365 рецепти, завинаги',
              done_title:'31 от 31', done_body:'Цял месец без алкохол. Браво!', over:'Месецът мина. Дните остават тук.', share:'Сподели', share_txt:'Изкарах 31 дни без алкохол с 365 Mocktails.', again:'Започни отначало', close:'Затвори' },
        en: { title:'31 days alcohol-free', lead:'One drink a day and one shopping list a week.', free:'The first 3 days are free',
              see:'See the plan', start_today:'Start today', start_jan:'Start on 1 January', waiting:'You start on 1 January',
              waiting_sub:'You can shop ahead now.', day:'Day {n} of 31', count:'{n} of 31 days alcohol-free', count_one:'1 of 31 days alcohol-free', count_zero:'Your first day is ahead',
              mark:'I went alcohol-free today', marked:'Marked ✓', recipe:'See the recipe', open:'Open the plan',
              missed:'A missed day spoils nothing. Carry on from today.',
              list:'Shopping list: days {a}-{b}', list_sub:'{n} items', list_title:'Days {a}-{b}', list_add:'Add to my list', garnish:'Fruit and mint for garnish', ice:'Ice', tip:'You can make the syrups at home: simmer 200 ml water with 200 g sugar and the herb or spice for 5 minutes, strain and keep in the fridge for up to 2 weeks.',
              days:'All days', pay_title:'Keep going to day 31', p1:'Recipes for all 31 days', p2:'A shopping list for every week', p3:'Plus all 365 recipes, forever',
              done_title:'31 of 31', done_body:'A whole month alcohol-free. Well done!', over:'The month is over. Your days stay here.', share:'Share', share_txt:'I did 31 alcohol-free days with 365 Mocktails.', again:'Start over', close:'Close' },
        de: { title:'31 Tage alkoholfrei', lead:'Ein Drink pro Tag und eine Einkaufsliste pro Woche.', free:'Die ersten 3 Tage sind kostenlos',
              see:'Plan ansehen', start_today:'Heute starten', start_jan:'Am 1.&nbsp;Januar starten', waiting:'Du startest am 1.&nbsp;Januar',
              waiting_sub:'Du kannst schon jetzt einkaufen.', day:'Tag {n} von 31', count:'{n} von 31 Tagen alkoholfrei', count_one:'1 von 31 Tagen alkoholfrei', count_zero:'Dein erster Tag liegt vor dir',
              mark:'Heute war alkoholfrei', marked:'Eingetragen ✓', recipe:'Rezept ansehen', open:'Plan öffnen',
              missed:'Ein verpasster Tag ist kein Problem. Mach heute weiter.',
              list:'Einkaufsliste: Tage {a}-{b}', list_sub:'{n} Produkte', list_title:'Tage {a}-{b}', list_add:'Zu meiner Liste', garnish:'Obst und Minze zum Garnieren', ice:'Eis', tip:'Die Sirupe kannst du selbst machen: 200 ml Wasser mit 200 g Zucker und dem Kraut oder Gewürz 5 Minuten köcheln, abseihen und bis zu 2 Wochen im Kühlschrank aufbewahren.',
              days:'Alle Tage', pay_title:'Weiter bis Tag 31', p1:'Rezepte für alle 31 Tage', p2:'Eine Einkaufsliste für jede Woche', p3:'Dazu alle 365 Rezepte, für immer',
              done_title:'31 von 31', done_body:'Ein ganzer Monat alkoholfrei. Bravo!', over:'Der Monat ist vorbei. Deine Tage bleiben hier.', share:'Teilen', share_txt:'Ich habe 31 alkoholfreie Tage mit 365 Mocktails geschafft.', again:'Neu beginnen', close:'Schließen' },
        es: { title:'31 días sin alcohol', lead:'Una bebida al día y una lista de la compra por semana.', free:'Los primeros 3 días son gratis',
              see:'Ver el plan', start_today:'Empezar hoy', start_jan:'Empezar el 1&nbsp;de&nbsp;enero', waiting:'Empiezas el 1&nbsp;de&nbsp;enero',
              waiting_sub:'Ya puedes hacer la compra.', day:'Día {n} de 31', count:'{n} de 31 días sin alcohol', count_one:'1 de 31 días sin alcohol', count_zero:'Tu primer día está por llegar',
              mark:'Hoy, sin alcohol', marked:'Marcado ✓', recipe:'Ver la receta', open:'Abrir el plan',
              missed:'Un día perdido no estropea nada. Sigue desde hoy.',
              list:'Lista de la compra: días {a}-{b}', list_sub:'{n} productos', list_title:'Días {a}-{b}', list_add:'Añadir a mi lista', garnish:'Fruta y menta para decorar', ice:'Hielo', tip:'Puedes hacer los siropes en casa: cuece a fuego lento 200 ml de agua con 200 g de azúcar y la hierba o especia durante 5 minutos, cuela y guarda en la nevera hasta 2 semanas.',
              days:'Todos los días', pay_title:'Sigue hasta el día 31', p1:'Recetas para los 31 días', p2:'Una lista de la compra para cada semana', p3:'Y las 365 recetas, para siempre',
              done_title:'31 de 31', done_body:'Un mes entero sin alcohol. ¡Enhorabuena!', over:'El mes ha terminado. Tus días se quedan aquí.', share:'Compartir', share_txt:'He pasado 31 días sin alcohol con 365 Mocktails.', again:'Empezar de nuevo', close:'Cerrar' },
        ru: { title:'31 день без алкоголя', lead:'Один напиток в день и один список покупок на неделю.', free:'Первые 3 дня бесплатно',
              see:'Открыть план', start_today:'Начать сегодня', start_jan:'Начать 1&nbsp;января', waiting:'Вы начинаете 1&nbsp;января',
              waiting_sub:'Продукты можно купить уже сейчас.', day:'День {n} из 31', count:'Без алкоголя: {n} из 31', count_one:'Без алкоголя: 1 из 31', count_zero:'Первый день впереди',
              mark:'Сегодня без алкоголя', marked:'Отмечено ✓', recipe:'Открыть рецепт', open:'Открыть план',
              missed:'Пропущенный день ничего не портит. Продолжайте с сегодняшнего.',
              list:'Список покупок: дни {a}-{b}', list_sub:'Продуктов: {n}', list_title:'Дни {a}-{b}', list_add:'Добавить в мой список', garnish:'Фрукты и мята для украшения', ice:'Лёд', tip:'Сиропы можно приготовить дома: варите 200 мл воды с 200 г сахара и травой или пряностью 5 минут, процедите и храните в холодильнике до 2 недель.',
              days:'Все дни', pay_title:'Дойдите до дня 31', p1:'Рецепты на каждый день', p2:'Список покупок на каждую неделю', p3:'И все 365 рецептов навсегда',
              done_title:'31 из 31', done_body:'Целый месяц без алкоголя. Браво!', over:'Месяц закончился. Ваши дни останутся здесь.', share:'Поделиться', share_txt:'31 день без алкоголя вместе с 365 Mocktails.', again:'Начать заново', close:'Закрыть' },
        pt: { title:'31 dias sem álcool', lead:'Um drink por dia e uma lista de compras por semana.', free:'Os 3 primeiros dias são grátis',
              see:'Ver o plano', start_today:'Começar hoje', start_jan:'Começar em 1º de janeiro', waiting:'Você começa em 1º de janeiro',
              waiting_sub:'Você já pode fazer as compras.', day:'Dia {n} de 31', count:'{n} de 31 dias sem álcool', count_one:'1 de 31 dias sem álcool', count_zero:'Seu primeiro dia está chegando',
              mark:'Hoje fiquei sem álcool', marked:'Marcado ✓', recipe:'Ver a receita', open:'Abrir o plano',
              missed:'Um dia perdido não estraga nada. Continue a partir de hoje.',
              list:'Lista de compras: dias {a}-{b}', list_sub:'{n} itens', list_title:'Dias {a}-{b}', list_add:'Adicionar à minha lista', garnish:'Frutas e hortelã para decorar', ice:'Gelo', tip:'Você pode fazer os xaropes em casa: ferva 200 ml de água com 200 g de açúcar e a erva ou especiaria por 5 minutos, coe e guarde na geladeira por até 2 semanas.',
              days:'Todos os dias', pay_title:'Continue até o dia 31', p1:'Receitas para os 31 dias', p2:'Uma lista de compras para cada semana', p3:'E todas as 365 receitas, para sempre',
              done_title:'31 de 31', done_body:'Um mês inteiro sem álcool. Parabéns!', over:'O mês acabou. Seus dias ficam aqui.', share:'Compartilhar', share_txt:'Fiz 31 dias sem álcool com o 365 Mocktails.', again:'Começar de novo', close:'Fechar' },
        fr: { title:'31 jours sans alcool', lead:'Une boisson par jour et une liste de courses par semaine.', free:'Les 3 premiers jours sont gratuits',
              see:'Voir le plan', start_today:'Commencer aujourd\'hui', start_jan:'Commencer le 1er janvier', waiting:'Vous commencez le 1er janvier',
              waiting_sub:'Vous pouvez déjà faire les courses.', day:'Jour {n} sur 31', count:'{n} jours sur 31 sans alcool', count_one:'1 jour sur 31 sans alcool', count_zero:'Votre premier jour arrive',
              mark:'Aujourd\'hui, sans alcool', marked:'Noté ✓', recipe:'Voir la recette', open:'Ouvrir le plan',
              missed:'Un jour manqué ne gâche rien. Reprenez à partir d\'aujourd\'hui.',
              list:'Liste de courses : jours {a}-{b}', list_sub:'{n} articles', list_title:'Jours {a}-{b}', list_add:'Ajouter à ma liste', garnish:'Fruits et menthe pour décorer', ice:'Glaçons', tip:'Vous pouvez préparer les sirops à la maison : faites frémir 200 ml d\'eau avec 200 g de sucre et l\'herbe ou l\'épice pendant 5 minutes, filtrez et gardez au réfrigérateur jusqu\'à 2 semaines.',
              days:'Tous les jours', pay_title:'Continuez jusqu\'au jour 31', p1:'Les recettes des 31 jours', p2:'Une liste de courses pour chaque semaine', p3:'Et les 365 recettes, pour toujours',
              done_title:'31 sur 31', done_body:'Un mois entier sans alcool. Bravo !', over:'Le mois est terminé. Vos jours restent ici.', share:'Partager', share_txt:'J\'ai fait 31 jours sans alcool avec 365 Mocktails.', again:'Recommencer', close:'Fermer' },
    };
    // Where the recipes name one product in different ways, the shopping list uses this name
    const NAMES = {
        bg: { 'basil syrup':'Сироп от босилек', agave:'Сироп от агаве', 'orange peel':'Портокалова кора (лентички)' },
        en: { agave:'Agave syrup', 'orange peel':'Orange peel (strips)' },
        de: { 'blackcurrant juice':'Cassissaft', agave:'Agavendicksaft', 'orange peel':'Orangenschale (Streifen)' },
        es: { 'fruit juice':'Zumo de frutas', 'thyme syrup':'Sirope de tomillo', 'cinnamon syrup':'Sirope de canela', agave:'Sirope de agave', 'orange peel':'Piel de naranja (tiras)' },
        ru: { 'fruit juice':'Фруктовый сок', 'thyme syrup':'Сироп тимьяна', 'lime juice':'Лаймовый сок', 'tonic water':'Тоник', 'cinnamon syrup':'Коричный сироп', 'strawberry juice':'Клубничный сок', 'ginger beer':'Имбирное пиво', 'coconut milk':'Кокосовое молоко', 'basil syrup':'Базиликовый сироп', 'apple juice':'Яблочный сок', 'ginger syrup':'Имбирный сироп', 'vanilla syrup':'Ванильный сироп', 'pear juice':'Грушевый сок', agave:'Сироп агавы', 'orange peel':'Апельсиновая цедра (полоски)' }
    };
    const x = (k, v) => { let s = (TXT[LANG] || TXT.en)[k] || TXT.en[k]; for (const i in (v || {})) s = s.replace('{' + i + '}', v[i]); return s; };
    const byId = id => allMocktails.find(m => Number(m.id) === id);
    const drink = n => byId(DAYS[n - 1]);

    let st = null;
    try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!st || typeof st.start !== 'string' || !Array.isArray(st.done)) st = null;
    const save = () => { try { st ? localStorage.setItem(KEY, JSON.stringify(st)) : localStorage.removeItem(KEY); } catch (e) {} };

    const now = () => (window.PLAN31_NOW ? new Date(window.PLAN31_NOW) : new Date());
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const num = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
    const today = () => st ? num(iso(now())) - num(st.start) + 1 : 0;    // 1..31 while the plan runs
    const cur = () => Math.min(TOTAL, Math.max(1, today()));
    const locked = n => n > FREE_DAYS && !isPremium;
    const nextJan = () => { const d = now(); return d.getMonth() === 11 ? (d.getFullYear() + 1) + '-01-01' : null; };

    // The drinks of the free days open in the main list too
    const baseLocked = isLocked;
    isLocked = item => {
        const n = DAYS.indexOf(Number(item && item.id)) + 1;
        return st && n >= 1 && n <= FREE_DAYS ? false : baseLocked(item);
    };

    // ---- weekly list: same products are added together
    function weekItems(a, b) {
        const sum = new Map(); let garnish = false, ice = false;
        for (let n = a; n <= b; n++) {
            const cut = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
            const parts = cut(loc(drink(n), 'ingredients')), en = cut(drink(n).ingredients_en);
            parts.forEach((p, i) => {
                const m = p.match(/^(\d+(?:[.\/]\d+)?)\s*(мл|ml|ч\.\s?л\.|tsp|EL|TL|cdta\.?)?\s*(.+)$/i);
                if (!m) { if (i === parts.length - 1) garnish = true; else ice = true; return; }
                const q = m[1].includes('/') ? m[1].split('/').reduce((p1, p2) => p1 / p2) : Number(m[1]);
                const id = (en[i] || m[3]).replace(/^[\d.\/]+\s*(ml |tsp |strip )?/i, '').toLowerCase();
                const name = (NAMES[LANG] || {})[id] || m[3].charAt(0).toUpperCase() + m[3].slice(1), k = id + '|' + (m[2] || '');
                const o = sum.get(k) || { name, unit: m[2] || '', q: 0 }; o.q += q; sum.set(k, o);
            });
        }
        const out = [...sum.values()].sort((p, q) => q.q - p.q).map(o => convertUnits(`${o.q}${o.unit ? ' ' + o.unit : ''} ${o.name}`));
        if (garnish) out.push(x('garnish'));
        if (ice) out.push(x('ice'));
        return out;
    }
    // Free users get the list for the open days only
    function weekOf(n) { let [a, b] = WEEKS.find(w => n >= w[0] && n <= w[1]); if (!isPremium && a === 1) n <= FREE_DAYS ? b = FREE_DAYS : a = FREE_DAYS + 1; return [a, b]; }

    // ---- styles
    const css = document.createElement('style');
    css.textContent = `
      .p31-card{display:block;width:100%;text-align:left}
      .p31-h{font-family:'Gelasio',Georgia,serif;font-weight:700;line-height:1.12;color:var(--cream)}
      .p31-line{border:1.5px solid var(--mint-dark);color:var(--mint-dark);background:transparent;border-radius:999px;font-weight:600}
      .p31-on{background:var(--mint);color:var(--mint-dark);border-radius:999px;font-weight:600}
      #p31-view{position:fixed;inset:0;z-index:45;background:var(--ink);overflow-y:auto;overscroll-behavior:contain}
      .p31-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
      .p31-day{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;background:#fff;padding:0;border:0}
      .p31-day img{width:100%;height:100%;object-fit:cover;filter:grayscale(.55);opacity:.5;transition:filter .5s,opacity .5s}
      .p31-day.done img{filter:none;opacity:1}
      .p31-day b{position:absolute;left:7px;top:5px;font-size:13px;font-weight:700;color:var(--cream);line-height:1.3}
      .p31-day.done b{background:#fff;border-radius:999px;padding:0 6px;left:5px;top:5px}
      .p31-day.now{outline:3px solid var(--citrus);outline-offset:-3px}
      .p31-day.now img{outline:none}
      .p31-day svg{position:absolute;right:6px;bottom:6px;color:var(--cream-dim)}
      .p31-day.last{grid-column:span 5;aspect-ratio:auto;height:96px}
      @media (prefers-reduced-motion:reduce){.p31-day img{transition:none}}`;
    document.head.appendChild(css);

    const LOCK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
    const section = document.createElement('section');
    section.id = 'p31-home'; section.className = 'mb-7';
    document.getElementById('cotd-section').before(section);
    const view = document.createElement('div'); view.id = 'p31-view'; view.className = 'hidden'; document.body.appendChild(view);
    const sheet = document.createElement('div'); sheet.id = 'p31-sheet'; sheet.className = 'fixed inset-0 z-50 hidden'; document.body.appendChild(sheet);

    const countText = () => { const c = st.done.length; return c ? (c === 1 ? x('count_one') : x('count', { n: c })) : x('count_zero'); };
    const markBtn = (n, cls) => st.done.includes(n)
        ? `<button onclick="plan31.toggle(${n})" class="p31-on w-full ${cls}">${x('marked')}</button>`
        : `<button onclick="plan31.toggle(${n})" class="btn-gold w-full ${cls}">${x('mark')}</button>`;

    function home() {
        if (!allMocktails.length) return;
        if (!st) {
            section.innerHTML = `
              <div class="deco-card p-5">
                <div class="grid grid-cols-3 gap-2 mb-4">${[1,2,3].map(n => `<img src="${getDriveImg(drink(n).image)}" alt="" class="w-full h-24 object-cover rounded-xl">`).join('')}</div>
                <h2 class="p31-h text-[1.6rem] mb-1.5">${x('title')}</h2>
                <p class="text-cream-dim text-[15px] leading-relaxed mb-4">${x('lead')}${isPremium ? '' : ' ' + x('free') + '.'}</p>
                <button onclick="plan31.open()" class="btn-gold w-full py-3.5 text-[15px]">${x('see')}</button>
              </div>`;
            return;
        }
        const td = today(), n = cur(), d = drink(n);
        const label = td < 1 ? x('waiting') : td > TOTAL ? x('title') : x('day', { n });
        section.innerHTML = `
          <div class="deco-card">
            <button onclick="plan31.open()" class="p31-card">
              <img src="${getDriveImg(d.image)}" alt="" class="w-full h-[190px] object-cover">
              <div class="px-4 pt-3.5"><h2 class="p31-h text-[1.6rem]">${label}</h2>
              <p class="text-cream-dim text-[15px] mt-1">${td < 1 ? x('waiting_sub') : td > TOTAL ? x('over') : escapeHtml(loc(d, 'name'))}</p></div>
            </button>
            <div class="p-4 pt-3.5 space-y-2">${td >= 1 && td <= TOTAL ? markBtn(n, 'py-3.5 text-[15px]') : ''}
              <button onclick="plan31.open()" class="p31-line w-full py-3 text-[15px]">${x('open')}</button></div>
          </div>`;
    }

    function paintView() {
        const td = today(), n = cur(), d = drink(n), on = !!st, runs = on && td >= 1 && td <= TOTAL;
        const [a, b] = weekOf(n), all = on && st.done.length === TOTAL;
        const missed = runs && td > 1 && st.done.length < td - 1;
        const head = `<div class="flex items-center justify-between mb-5">
            <button onclick="history.back()" class="round-btn" aria-label="${x('close')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
            <span class="text-[14px] font-medium text-cream-dim">${on ? countText() : ''}</span><span class="w-9"></span></div>`;
        const top = all ? `
            <h1 class="p31-h text-[2.6rem]">${x('done_title')}</h1><p class="text-cream-dim text-[16px] mt-1 mb-5">${x('done_body')}</p>
            <button onclick="plan31.share()" class="btn-gold w-full py-3.5 mb-2">${x('share')}</button>
            <button onclick="plan31.reset()" class="p31-line w-full py-3">${x('again')}</button>`
          : !on ? `
            <h1 class="p31-h text-[2.2rem]">${x('title')}</h1><p class="text-cream-dim text-[16px] leading-relaxed mt-2 mb-5">${x('lead')}${isPremium ? '' : ' ' + x('free') + '.'}</p>
            <button onclick="plan31.start('${iso(now())}')" class="btn-gold w-full py-3.5">${x('start_today')}</button>
            ${nextJan() ? `<button onclick="plan31.start('${nextJan()}')" class="p31-line w-full py-3 mt-2">${x('start_jan')}</button>` : ''}`
          : td > TOTAL ? `
            <h1 class="p31-h text-[2.2rem]">${countText()}</h1><p class="text-cream-dim text-[16px] mt-2 mb-5">${x('over')}</p>
            <button onclick="plan31.reset()" class="p31-line w-full py-3">${x('again')}</button>` : `
            <h1 class="p31-h text-[2.2rem]">${td < 1 ? x('waiting') : x('day', { n })}</h1>
            ${td < 1 ? `<p class="text-cream-dim text-[16px] mt-1">${x('waiting_sub')}</p>` : missed ? `<p class="text-cream-dim text-[15px] mt-1">${x('missed')}</p>` : ''}
            <div class="deco-card mt-4"><button class="p31-card" onclick="plan31.recipe(${n})">
              <img src="${getDriveImg(d.image)}" alt="" class="w-full h-[220px] object-cover">
              <div class="px-4 pt-3.5 pb-4"><div class="p31-h text-[1.4rem]">${escapeHtml(loc(d, 'name'))}</div>
              <div class="text-[15px] font-semibold text-citrus mt-1 flex items-center gap-1.5">${locked(n) ? LOCK : ''}${x('recipe')}</div></div></button></div>
            ${runs ? `<div class="mt-3">${markBtn(n, 'py-4 text-[16px]')}</div>` : ''}`;
        const list = all || td > TOTAL ? '' : `
            <button onclick="plan31.list(${a},${b})" class="w-full mt-3 bg-white border border-gold-dim rounded-2xl px-4 py-3.5 flex items-center justify-between text-left">
              <span><span class="block text-[15px] font-semibold text-cream">${x('list', { a, b })}</span><span class="block text-[14px] text-cream-dim">${x('list_sub', { n: weekItems(a, b).length })}</span></span>
              <span class="text-gold">${locked(b) ? LOCK : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>'}</span></button>`;
        view.innerHTML = `<div class="max-w-md mx-auto px-5 pt-5 pb-12">${head}${top}${list}
            <h2 class="p31-h text-[1.3rem] mt-8 mb-3">${x('days')}</h2>
            <div class="p31-grid">${DAYS.map((_, i) => { const k = i + 1, done = on && st.done.includes(k);
                return `<button onclick="plan31.recipe(${k})" aria-label="${x('day', { n: k })}" class="p31-day ${done ? 'done' : ''} ${runs && k === n ? 'now' : ''} ${k === TOTAL ? 'last' : ''}">
                <img src="${getDriveImg(drink(k).image)}" alt="" loading="lazy"><b>${k}</b>${locked(k) && !done ? LOCK : ''}</button>`; }).join('')}</div></div>`;
    }

    function showSheet(html) {
        sheet.innerHTML = `<div onclick="plan31.shut()" class="sheet-overlay absolute inset-0 bg-black/40"></div>
          <div class="sheet-panel absolute bottom-0 left-0 right-0 max-w-md mx-auto max-h-[90vh] overflow-y-auto no-scrollbar"><div class="bg-ink p-4 pt-5 pb-8 safe-bottom">
          <div class="sheet-handle"></div>${html}
          <button onclick="plan31.shut()" class="w-full mt-3 border border-gold-dim bg-white text-cream py-3 text-sm font-semibold">${x('close')}</button></div></div>`;
        sheet.classList.remove('hidden');
    }
    const refresh = () => { home(); if (!view.classList.contains('hidden')) paintView(); };

    function pay() {
        countStep('plan_locked');
        openPaywall();
        const m = document.getElementById('paywall-modal');
        m.querySelector('[data-i18n="paywall_title"]').textContent = x('pay_title');
        m.querySelector('[data-i18n="paywall_subtitle"]').textContent = x('free');
        document.getElementById('paywall-content').querySelectorAll('span.text-cream').forEach((el, i) => { el.textContent = x('p' + (i + 1)); });
    }
    // The normal paywall gets its own words back
    const basePay = openPaywall;
    openPaywall = function () { ['title', 'subtitle'].forEach(k => { document.querySelector(`#paywall-modal [data-i18n="paywall_${k}"]`).textContent = t('paywall_' + k); }); basePay(); };

    window.plan31 = {
        open() { countStep('plan'); if (view.classList.contains('hidden')) history.pushState({ p31: 1 }, ''); view.classList.remove('hidden'); document.body.style.overflow = 'hidden'; paintView(); view.scrollTop = 0; },
        start(day) { st = { start: day, done: [] }; save(); haptic(); render(false); refresh(); view.scrollTop = 0; },
        toggle(n) { if (!st || n > today()) return; st.done = st.done.includes(n) ? st.done.filter(k => k !== n) : [...st.done, n]; save(); haptic(12); refresh(); },
        recipe(n) {
            if (locked(n)) return pay();
            const d = drink(n), old = isLocked; isLocked = () => false;
            const card = renderCard(d, d._idx).replace(`id="card-${d._idx}"`, '').replace('cocktail-card ', ''); isLocked = old;
            const mark = st && n <= today() ? `<div class="mt-3">${markBtn(n, 'py-3.5 text-[15px]').replace(/plan31\.toggle\((\d+)\)/, 'plan31.toggle($1);plan31.recipe($1)')}</div>` : '';
            showSheet(`<h2 class="p31-h text-[1.3rem] text-center mb-3">${x('day', { n })}</h2>${card}${n < today() || (st && n === today()) ? mark : ''}`);
        },
        list(a, b) {
            if (locked(b)) return pay();
            showSheet(`<h2 class="p31-h text-[1.5rem] text-center mb-3">${x('list_title', { a, b })}</h2><div class="bg-white border border-gold-dim rounded-2xl px-4 py-1">
              ${weekItems(a, b).map(s => { const [q, w] = splitIng(s); return `<div class="ing-row">${q ? `<span class="ing-amt">${escapeHtml(q)}</span>` : ''}<span>${escapeHtml(w)}</span></div>`; }).join('')}</div>
              <p class="text-cream-dim text-[14px] leading-relaxed mt-3 px-1">${x('tip')}</p>
              <button onclick="plan31.addList(${a},${b},this)" class="btn-gold w-full py-3.5 mt-4 text-[15px]">${x('list_add')}</button>`);
        },
        addList(a, b, btn) {
            weekItems(a, b).forEach(text => { if (!shopping.some(s => s.text.toLowerCase() === text.toLowerCase())) shopping.push({ text, done: false }); });
            saveShopping(); updateShoppingBadge(); haptic(); btn.textContent = t('list_added');
        },
        share() { const text = x('share_txt'), url = 'https://play.google.com/store/apps/details?id=eu.mixmaster365.twa';
            if (navigator.share) navigator.share({ text, url }).catch(() => {}); else { navigator.clipboard && navigator.clipboard.writeText(text + ' ' + url); showToast(t('toast_link_copied')); } },
        reset() { st = null; save(); render(false); refresh(); view.scrollTop = 0; },
        shut() { sheet.classList.add('hidden'); }
    };
    window.addEventListener('popstate', () => { sheet.classList.add('hidden'); view.classList.add('hidden'); document.body.style.overflow = ''; });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    const baseRefresh = refreshDynamic;
    refreshDynamic = function () { baseRefresh(); refresh(); };
    render(false); home();
})();
