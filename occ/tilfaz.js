/* 📺 الإدارة: التلفاز في بلاصة وحدة (29/12). نفس المعطيات القدم: tvBoards، tah/_tv، tah/_tvx */
(function(){
    'use strict';
    if(window.TVU || !window._bb) return;
    var b = window._bb, P = 'GestionPetitAnge/', E = b.E, esc = b.esc, q = b.q, X = {"arrow-up": "<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>", "arrow-down": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>"};
    var BO = null, ST = {}, bnd = '', ED = null, ED0 = '', busy = 0, on = 0;
    function svg(n, z){ return X[n] ? '<svg viewBox="0 0 24 24" width="' + (z || 22) + '" height="' + (z || 22) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + X[n] + '</svg>' : b.svg(n, z); }
    function css(){
        b.css(); if(E('tuCss')) return; var s = document.createElement('style'); s.id = 'tuCss';
        s.textContent = ''
            + '.bbx .cp{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:13px}body .bbx .cp button{width:auto;min-height:44px;padding:7px 15px;border-radius:14px;background:#fff;color:var(--t);font-size:15px}body .bbx button.tg{flex:none;width:54px;height:32px;min-height:32px;padding:0;border-radius:16px;background:#cfd2df;position:relative}body .bbx button.tg:after{content:"";position:absolute;right:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .15s}body .bbx button.tg.on{background:#0f7d5c}body .bbx button.tg.on:after{transform:translateX(-22px)}.bbx .lb{margin:4px 4px 6px;font-size:14.5px;color:var(--m)}'
            + '.bbx .bo{display:flex;gap:11px;align-items:center;padding:11px 0}.bbx .bo+.bo{border-top:1px solid var(--l)}body .bbx .bo .im{position:relative;flex:none;width:96px;height:58px;min-height:0;padding:0;border-radius:13px;overflow:hidden;background:#20233b}.bbx .bo img{display:block;width:100%;height:100%;object-fit:cover}.bbx .bo .im i{position:absolute;inset:0;display:grid;place-items:center;color:#fff;background:rgba(20,20,45,.35)}'
            + '.bbx .bo .tx{flex:1;min-width:0;cursor:pointer}.bbx .bo .tx b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:16px;font-weight:700;line-height:1.4}.bbx .bo .tx small{display:block;color:var(--m);font-size:13.5px;line-height:1.5}'
            + '.bbx .bo .ud{display:grid;gap:4px;flex:none}body .bbx .bo .ud button{width:44px;height:44px;min-height:44px;padding:0;border-radius:13px;background:var(--s);color:var(--a)}'
            + 'body .bbx label.up{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:8px 14px;box-sizing:border-box;border-radius:17px;background:var(--a);color:#fff;font-weight:700;font-size:16px;cursor:pointer}.bbx label.up input{position:absolute;opacity:0;width:1px!important;height:1px!important;min-height:0!important;margin:0!important;padding:0!important}'
            + '.bbx .sc{position:relative;width:100%;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#000;margin-bottom:11px}.bbx .sc img{display:block;width:100%;height:100%;object-fit:contain}.bbx .sc.cv img{object-fit:cover}.bbx .sc span{position:absolute;left:0;right:0;bottom:6%;text-align:center;color:#fff;font-weight:700;font-size:17px;text-shadow:0 2px 9px #000}.bbx .sc p{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#fff;font-size:14.5px}'
            + '.bbx .fl{margin:0 0 4px;font-size:14px;color:var(--m)}.bbx .d2{display:grid;grid-template-columns:1fr 1fr;gap:9px}.bbx .d2>*{min-width:0}.bbx .d2 label{font-size:14px;color:var(--m)}.bbx .d2 input{min-width:0;max-width:100%;-webkit-appearance:none;appearance:none}body .bbx .cp.in button{background:var(--b)}body .bbx .cp button.on,body .bbx .cp.in button.on{background:var(--a);color:#fff}';
        document.head.appendChild(s);
    }
    function low(){ var p = E('bbP'); if(p) p.style.zIndex = '2147479999'; }   /* نوافذ الفيديو القديمة تتحلّ فوقها */
    function rd(){ css(); b.draw(); }
    function later(){ clearTimeout(later.t); later.t = setTimeout(function(){ if(on && E('bbP')) rd(); }, 120); }
    function bind(){
        var u = b.uid(); if(!u || bnd === u) return; bnd = u; ED = null;
        /* الأفيشات ما يتحمّلو كان وقت تتحلّ صفحتهم */
        if(window._spdGo) window._spdGo('tvBoards');
        db.ref(P + 'tvBoards').on('value', function(s){ BO = s.val() || {}; later(); }, function(){ BO = BO || {}; later(); });
        db.ref('.info/serverTimeOffset').on('value', function(s){ OFF = +s.val() || 0; });
        db.ref(P + 'tah/_tv').on('value', function(s){ ST = s.val() || {}; later(); }, function(){});
    }
    /* ══ الحالة ══ */
    var OFF = 0;
    function auto(id){ return /^(cb_|club_|cs_|evt_|vid_evt_|act_)|^vz_post$/.test(id); }
    function live(id){ return /^(cb_|club_|cs_)|^vz_post$/.test(id) && window.PAOcc && window.PAOcc.club; }
    function kind(r){ var t = b.today(); return r.to && t > r.to ? 'old' : !r.on ? 'off' : r.from && t < r.from ? 'soon' : 'now'; }
    function ids(k){ return Object.keys(BO || {}).filter(function(i){ var r = BO[i]; return r && typeof r === 'object' && (r.d || r.vid || r.yt) && kind(r) === k; }).sort(function(x, y){ return (BO[x].ord || 0) - (BO[y].ord || 0); }); }
    function ds(d){ var p = String(d).split('-'); return (+p[2]) + '/' + (+p[1]); }
    function when(r){ var k = kind(r), o = r.from && r.to ? (r.from === r.to ? 'نهار ' + ds(r.from) : 'من ' + ds(r.from) + ' لـ ' + ds(r.to)) : r.from && k === 'soon' ? 'من ' + ds(r.from) : r.to ? 'لين ' + ds(r.to) : 'كلّ يوم'; return o + '، ' + (parseInt(r.sec, 10) || 15) + ' ثانية'; }
    function name(r){ return r.title ? esc(r.title) : r.vid || r.yt ? 'فيديو بلا إسم' : 'أفيش بلا إسم'; }
    function tvs(){ var L = Object.keys(ST).map(function(k){ return ST[k] && ST[k].at || 0; }).sort(), a = L[L.length - 1] || 0; return { at:a, on:a && Date.now() + OFF - a < 180000 }; }
    /* التليفون رجع توّا من النوم: المعلومة القديمة موش دليل */
    function wait(){ return !!(window.paLink && !window.paLink.ok(15000)); }
    document.addEventListener('visibilitychange', function(){ if(!document.hidden) setTimeout(later, 16000); });
    function card(id, i, L){
        var r = BO[id], v = r.vid || r.yt, k = kind(r);
        return '<div class="bo"><button type="button" class="im" aria-label="شوفو كبير" onclick="TVU.ed(' + q(id) + ')"><img loading="lazy" src="' + esc(r.d || '') + '" alt="" onerror="this.style.visibility=\'hidden\'">' + (v ? '<i>' + svg('play', 24) + '</i>' : '') + '</button>'
            + '<div class="tx" role="button" tabindex="0" onclick="TVU.ed(' + q(id) + ')"><b>' + name(r) + '</b><small>' + when(r) + (auto(id) ? '<br>يتصنع وحدو من الرزنامة' : '') + '</small></div>'
            + (k === 'now' && L.length > 1 && !auto(id) ? '<div class="ud">' + (i ? '<button type="button" aria-label="قدّمو" onclick="TVU.mv(' + q(id) + ',-1)">' + svg('arrow-up', 20) + '</button>' : '') + (i < L.length - 1 ? '<button type="button" aria-label="أخّرو" onclick="TVU.mv(' + q(id) + ',1)">' + svg('arrow-down', 20) + '</button>' : '') + '</div>' : '') + '</div>';
    }
    function sec(t, L, e){ return L.length || e ? '<h4>' + t + ' (' + L.length + ')</h4>' + (L.length ? '<div class="c">' + L.map(card).join('') + '</div>' : b.empty(e)) : ''; }
    /* 👋 «مرحبا» بالـporte-clé: علاش تخرج ولّا ما تخرجش. التلفاز ما يشوفش الجهاز وحدو، كمبيوتر الكاسة هو اللي يقوللو */
    var TRY = null, tT = 0;
    function why(){
        var h = window.hikHB ? window.hikHB() : null, s = tvs(), lk = window.hikLinks ? window.hikLinks() || {} : {}, n = Object.keys(lk).filter(function(k){ return lk[k] && lk[k].t === 'k'; }).length;
        if(!h || !h.ts) return ['o', 'كمبيوتر الكاسة مازال ما تربطش. هو اللي يقول للتلفاز شكون دخل', 'كيفاش نركّبو'];
        if(Date.now() + OFF - h.ts > 180000 && wait()) return ['', 'نثبّتو في كمبيوتر الكاسة…', ''];
        if(Date.now() + OFF - h.ts > 180000) return ['o', window.hikWhy ? window.hikWhy(b.iso(new Date(h.ts)) === b.today() ? '' : 'من ' + ds(b.iso(new Date(h.ts)))) : 'كمبيوتر الكاسة مقطوع', 'الأجهزة'];
        if(!h.page) return ['o', 'كمبيوتر الكاسة فيه الجسر القديم. يلزمو الجديد', 'كيفاش نركّبو'];
        if(!h.ok) return ['o', 'جهاز الباب ما يجاوبش', 'الأجهزة'];
        if(!n) return ['o', 'ما فمّا حتّى طفل مربوط بـporte-clé', 'الأجهزة'];
        if(!s.on && wait()) return ['', 'نثبّتو في التلفاز…', ''];
        if(!s.on) return ['o', 'التلفاز طافي ولّا بلا أنترنت', ''];
        return ['g', 'تخدم، ' + n + ' طفل مربوط بـporte-clé', ''];
    }
    function hiCard(){
        var w = why(), x = TRY && (TRY.st === 'ok' ? 'التجربة خرجت على التلفاز' : TRY.st === 'no' ? 'التجربة ما خرجتش: حدّث التلفاز وعاود' : 'نستنّاو التلفاز…');
        return '<h4>«مرحبا» بالـporte-clé</h4><div class="c">' + b.row('key-round', w[0], w[0] === 'g' ? 'التلفاز يقول «مرحبا»' : w[0] ? '«مرحبا» ما تخرجش توّا' : 'لحظة', w[1], w[2] ? '<button type="button" class="s l" onclick="bebOpen(\'v\')">' + w[2] + '</button>' : '')
            + b.row('monitor', !TRY ? '' : TRY.st === 'ok' ? 'g' : TRY.st === 'no' ? 'x' : '', 'جرّب على التلفاز', x || 'تخرج «مرحبا» تجربة، بلا إسم طفل', '<button type="button" class="s l"' + (TRY && TRY.st === 'w' ? ' disabled' : '') + ' onclick="TVU.hi()">جرّب</button>') + '</div>';
    }
    function hi(){
        if(TRY && TRY.st === 'w') return; if(!b.net()) return b.toast('ما فماش أنترنت', 1);
        var id = 'try_' + Date.now(), R = db.ref(P + 'tah/_tvx/hiAck'), f, me = TRY = { id:id, st:'w' }; rd();
        var end = function(st){ if(me.st !== 'w') return; me.st = st; clearTimeout(tT); R.off('value', f); later(); };
        f = R.on('value', function(s){ var v = s.val(); if(v && v.id === id) end('ok'); }, function(){}); tT = setTimeout(function(){ end('no'); }, 20000);
        db.ref(P + 'tah/_tvx/hello').set({ n:'Petit Ange', f:'أولادنا', id:id, at:Date.now() + OFF, p:null }).catch(function(e){ end('no'); b.err(e); });
    }
    function page(){
        var s = tvs(), h = '<div class="c">' + b.row('monitor', s.on ? 'g' : wait() ? '' : 'o', s.on ? 'التلفاز شاعل' : wait() ? 'نثبّتو في التلفاز…' : 'التلفاز طافي ولّا بلا أنترنت', s.at ? 'آخر علامة ' + (b.iso(new Date(s.at)) === b.today() ? 'اليوم ' : ds(b.iso(new Date(s.at))) + ' ') + b.HM(s.at) : 'ما بعث حتّى علامة', s.on ? '<button type="button" class="s l" onclick="tvCmd(\'reload\')">حدّثو</button>' : '') + '</div>';
        h += '<div class="two"><label class="up">' + svg('image', 20) + 'زيد أفيش<input type="file" accept="image/*" multiple onchange="TVU.up(this)"></label>' + '<button type="button" class="l" onclick="TVU.vid()">' + svg('play', 20) + 'زيد فيديو</button></div>';
        if(!BO) h += b.empty('نحمّلو الأفيشات…');
        else {
            var N = ids('now').filter(function(i){ return !live(i); }), A = ids('now').filter(live);
            h += sec('يتعدّاو توّا، بالترتيب', N, 'ما فماش أفيش يتعدّى توّا') + sec('مبرمجين لقدّام', ids('soon')) + sec('موقّفين', ids('off')) + sec('وفى وقتهم', ids('old'));
            h += '<p class="sub" style="margin-top:13px;">يدخلو وحدهم في الدورة: المناسبات، النوادي' + (A.length ? ' (' + A.length + ')' : '') + '، الطبيبة، الخروج بكري وصور اليوم.</p>';
        }
        h += hiCard();
        h += '<h4>التلفاز</h4><div class="c">' + b.row('bell-ring', '', 'رسالة عاجلة', 'تغطّي الشاشة توّا', b.svg('chevron-left', 20), 'TVU.go(\'urg\')') + b.row('settings', '', 'الموسيقى والطقس والليل', 'شنوّة يخدم ووقتاش', b.svg('chevron-left', 20), 'TVU.go(\'music\')')
            + b.row('monitor', '', 'إعدادات الشاشة والحسابات', 'مدّة الشاشات، السرعة، حساب التلفاز', b.svg('chevron-left', 20), 'TVU.go(\'cfg\')') + b.row('baby', '', 'صور اليوم وفيديوات الأولياء', 'نحّي تصويرة ولّا وافق على فيديو', b.svg('chevron-left', 20), 'TVU.go(\'old\')') + '</div>';
        return { t:'التلفاز', s:'اضغط على الأفيش باش تشوفو ولّا تبدّلو', h:h };
    }
    /* ══ أفيش واحد ══ */
    var K = ['title','fit','anim','ken','sec','from','to','on'];
    function pick(r){ return { title:r.title || '', fit:r.fit || 'contain', anim:r.anim || 'fade', ken:!!r.ken, sec:parseInt(r.sec, 10) || 15, from:r.from || '', to:r.to || '', on:!!r.on }; }
    function ed(id){ var r = (BO || {})[id]; if(!r) return; if(r.vid || r.yt){ if(typeof window.pvEd === 'function'){ low(); return window.pvEd(id); } } ED = Object.assign({ id:id }, pick(r)); ED0 = JSON.stringify(ED); b.page(pEd, eBk); low(); var p = E('bbP'); if(p) p.scrollTop = 0; }
    function eBk(){ if(busy) return false; if(JSON.stringify(ED) !== ED0){ b.sheet('<h3>عندك تبديل ما تسجّلش</h3><p class="sub">كان تخرج توّا، الأفيش يقعد كيما كان.</p><div class="one">' + b.B('سجّل', 'bbX();TVU.save()') + b.B('اخرج بلا تسجيل', 'bbX();TVU.home()', 'l') + '</div>'); return false; } home(); return false; }
    function chip(k, v, t){ return '<button type="button" class="' + (ED[k] === v ? 'on' : '') + '" onclick="TVU.set(\'' + k + '\',' + (typeof v === 'string' ? '\'' + v + '\'' : v) + ')">' + t + '</button>'; }
    function pEd(){
        var o = ED, r = (BO || {})[o.id]; if(!r) return { t:'الأفيش', h:b.empty('الأفيش هذا تنحّى') };
        var L = ids('now').filter(function(i){ return !live(i); }), n = L.indexOf(o.id), k = kind(Object.assign({}, r, o)), au = auto(o.id);
        var h = '<div class="sc' + (o.fit === 'cover' ? ' cv' : '') + '"><img src="' + esc(r.d) + '" alt="" onerror="this.outerHTML=\'<p>التصويرة ما تتحلّش. التلفاز يتعدّاها وحدو</p>\'">' + (o.title ? '<span>' + esc(o.title) + '</span>' : '') + '</div>';
        h += '<div class="c">' + b.row('clock', k === 'now' ? 'g' : k === 'old' ? 'x' : 'n', { now:'يتعدّى توّا' + (n > -1 ? '، رقم ' + (n + 1) + ' من ' + L.length : ''), soon:'يبدا نهار ' + (o.from ? ds(o.from) : ''), off:'موقّف', old:'وفى وقتو نهار ' + (o.to ? ds(o.to) : '') }[k], 'على التلفازات الكلّ، ' + when(Object.assign({}, r, o)))
            + b.row('monitor', '', 'يخرج على التلفاز', '', '<button type="button" class="tg' + (o.on ? ' on' : '') + '" role="switch" aria-checked="' + o.on + '" aria-label="يخرج على التلفاز" onclick="TVU.set(\'on\',' + !o.on + ')"></button>') + '</div>';
        if(au) h += '<p class="sub">الأفيش هذا يتصنع وحدو من الرزنامة ولّا الحفلات. الوقت والإسم يتبدّلو من غادي.</p>';
        else h += '<div class="c" style="padding:13px 15px 5px;"><p class="fl">الإسم اللي يبان تحت التصويرة (اختياري)</p><input type="text" value="' + esc(o.title) + '" oninput="TVU.val(\'title\',this.value)"><div class="d2"><label>من نهار<input type="date" value="' + esc(o.from) + '" onchange="TVU.val(\'from\',this.value)"></label><label>لين نهار<input type="date" value="' + esc(o.to) + '" onchange="TVU.val(\'to\',this.value)"></label></div>'
            + '<p class="fl">قدّاش يقعد في كلّ مرّة</p><div class="cp in">' + [8,12,15,20,30].concat([8,12,15,20,30].indexOf(o.sec) < 0 ? [o.sec] : []).map(function(x){ return chip('sec', x, x + ' ثانية'); }).join('') + '</div><p class="fl">التصويرة</p><div class="cp in">' + chip('fit', 'contain', 'كاملة') + chip('fit', 'cover', 'تعمّر الشاشة') + '</div><p class="fl">كيفاش يدخل</p><div class="cp in">' + chip('anim', 'fade', 'بالشويّة') + chip('anim', 'zoom', 'يكبر') + chip('anim', 'slide', 'من الجنب') + chip('ken', !o.ken, 'حركة بطيئة' + (o.ken ? ' ✓' : '')) + '</div></div>';
        if(!au) h += '<div class="one">' + b.B('احذف الأفيش', 'TVU.del()', 'l') + '</div>';
        return { t:name(Object.assign({}, r, o)), s:'هكّا يبان على التلفاز', h:h, f:'<div class="one" style="margin:0;"><button type="button" ' + (busy ? 'disabled' : '') + ' onclick="TVU.save()">' + (busy ? 'نسجّلو…' : 'سجّل') + '</button></div>' };
    }
    function send(u, ok, done){
        if(busy) return; if(!b.net()) return b.toast('ما فماش أنترنت. ما تسجّل شي', 1); busy = 1; rd(); var fin = 0; setTimeout(function(){ if(!fin) b.toast('الأنترنت ثقيلة: مازلنا نستنّاو التأكيد', 1); }, 9000);
        var w = {}; Object.keys(u).forEach(function(k){ w[P + 'tvBoards/' + k] = u[k]; });
        return db.ref().update(w).then(function(){ fin = 1; busy = 0; if(done) done(); if(ok) b.toast(ok); rd(); }, function(e){ fin = 1; busy = 0; b.err(e); rd(); });
    }
    function save(){
        var a = document.activeElement; if(a && a.blur) a.blur(); var o = ED, r = pick(BO[o.id] || {}), u = {}; if(o.from && o.to && o.to < o.from) return b.toast('نهار النهاية لازم يكون بعد نهار البداية', 1);
        K.forEach(function(k){ if(o[k] !== r[k]) u[o.id + '/' + k] = o[k] === '' ? null : o[k]; }); if(!Object.keys(u).length) return b.toast('ما فماش تبديل');
        send(u, 'تسجّل. التلفاز يتبدّل وحدو', function(){ ED0 = JSON.stringify(ED); });
    }
    function del(){ b.sheet('<h3 class="r">تحذف الأفيش؟</h3><p class="sub">يتنحّى من التلفاز وما يرجعش. كان تحبّو يرتاح برك، وقّفو.</p><div class="one">' + b.B('إيه، احذفو', 'bbX();TVU.delGo()', 'rr') + b.B('لا، خلّيه', 'bbX()', 'l') + '</div>'); }
    function mv(id, d){ var L = ids('now').filter(function(i){ return !live(i); }), i = L.indexOf(id), j = i + d; if(i < 0 || j < 0 || j >= L.length) return; L.splice(i, 1); L.splice(j, 0, id); var u = {}; L.forEach(function(x, n){ if(!auto(x) && BO[x].ord !== (n + 1) * 10) u[x + '/ord'] = (n + 1) * 10; }); send(u, ''); }
    function up(inp){
        var F = Array.prototype.slice.call(inp.files || []); inp.value = ''; if(!F.length) return; if(!b.net()) return b.toast('ما فماش أنترنت. ما تزاد شي', 1);
        b.toast('نحضّرو ' + (F.length === 1 ? 'التصويرة' : F.length + ' تصاور') + '…'); var ok = 0, bad = 0;
        function end(){ if(ok + bad === F.length) b.toast(bad ? (ok ? ok + ' تزادو، و' : '') + bad + ' ما تزادوش. جرّب تصويرة أخرى' : ok === 1 ? 'الأفيش تزاد وبدا يتعدّى' : ok + ' أفيشات تزادو', !!bad); }
        F.forEach(function(f, n){ var rd0 = new FileReader(); rd0.onerror = function(){ bad++; end(); }; rd0.onload = function(){ var im = new Image(); im.onerror = function(){ bad++; end(); }; im.onload = function(){ var w = im.width, h = im.height, z = Math.min(1, 1920 / Math.max(w, h)); w = Math.round(w * z); h = Math.round(h * z); var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h);
            db.ref(P + 'tvBoards').push({ d:c.toDataURL('image/jpeg', .9), w:w, h:h, title:'', on:true, fit:'contain', anim:'fade', ken:false, sec:15, gap:60, stay:true, ord:Date.now() + n, at:Date.now() }).then(function(){ ok++; end(); }, function(){ bad++; end(); }); }; im.src = rd0.result; }; rd0.readAsDataURL(f); });
    }
    function home(){ css(); on = 1; ED = null; b.page(page, function(){ on = 0; }); low(); }
    window.TVU = { open:function(){ ['navGroupModal','tvModal','tvxM'].forEach(function(i){ var e = E(i); if(e) e.remove(); }); bind(); home(); var p = E('bbP'); if(p) p.scrollTop = 0; }, home:home, hi:hi, ed:ed, mv:mv, up:up, save:save, del:del,
        delGo:function(){ var u = {}, id = ED.id; u[id] = null; ED0 = JSON.stringify(ED); send(u, 'الأفيش تحذف', home); },
        set:function(k, v){ ED[k] = v; rd(); }, val:function(k, v){ ED[k] = v; },
        vid:function(){ b.sheet('<h3>زيد فيديو</h3><p class="sub">من التليفون (لين 100 ميغا) ولّا من YouTube.</p><div class="one">' + b.B('من التليفون', 'bbX();pvUp()') + b.B('من YouTube', 'bbX();pvYt()', 'l') + '</div>'); },
        go:function(k){ low(); if(k === 'cfg') return window.openTvModal && window.openTvModal(); if(k === 'old'){ var f = window.openBoardModal; while(f && f._tv) f = f._tv; return f && f(); } if(window.tvxOpen) window.tvxOpen(k); }, _t:{ ids:ids, kind:kind } };
})();
