/* 📒 سجلّ القبض والتصحيح (31/12). الإدارة برك.
   يقرا payLog (كلّ الوصولات) + المعاليم القديمة اللي ما عندهاش وصل. ما يعمل حتّى حساب ثاني.
   payCx/{id} = كلّ تصحيح { cid, pid, no, nm, k:'ret'|'re'|'err'|'how', a, w:السبب, by, ts, how, ls, to } ← ما يتفسخش
   الوصل الأصلي يقعد: payLog/{طفل}/{وصل}/ cancelled, cancelReason, cxK • parts/{i}/cancelled + amountCancelled (جزء) • offCash (نقداً تنحّى نفس النهار) • howLog */
(function(){
    'use strict';
    if(window.SJL || !window._bb) return;
    var b = window._bb, P = 'GestionPetitAnge/', T = P + 'tah/', E = b.E, esc = b.esc, q = b.q, row = b.row, B = b.B, K = b.K, num = b.num, SV = firebase.database.ServerValue;
    var MN = ['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'], DN = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'], HOW = ['نقداً','شيك','تحويل بنكي','e-Dinar / Mandat'];
    var KD = { month:['المعلوم الشهري','calendar-days',''], reg:['الترسيم','bookmark','p'], meals:['الوجبات','soup','o'], saturday:['السبت','calendar-days','p'], supply:['المستلزمات','bookmark','g'], transport:['النقل','bus','n'], club:['النوادي','users',''], party:['الحفلات','gift','p'], x:['معاليم أخرى','plus','n'], debt:['ديون قديمة','history','n'] };
    var A = null, CX = {}, ERR = 0, LK = 0, F = { r:'m', d:b.today(), q:'', w:'', k:'', h:'', s:'', c:'', n:50 }, S = null;
    function r3(x){ return Math.round(num(x) * 1000) / 1000; }
    function f1(x){ return b.f1(x); }
    function M(x, c){ return '<b class="qm' + (c ? ' ' + c : '') + '">' + f1(x) + ' <i>د.ت</i></b>'; }
    function now(){ return window.paLink ? Math.round(window.paLink.now()) : Date.now(); }
    function dm(i){ return (+i.slice(8)) + ' ' + MN[+i.slice(5, 7) - 1]; }
    function dl(i){ return DN[new Date(i + 'T12:00:00').getDay()] + ' ' + dm(i) + (i.slice(0, 4) !== b.today().slice(0, 4) ? ' ' + i.slice(0, 4) : ''); }
    function mLbl(mk){ return MN[+String(mk).slice(5, 7) - 1] + ' ' + String(mk).slice(0, 4); }
    function clean(t){ return String(t || '').replace(/[^\u0600-\u06FFA-Za-z0-9 ()،.:×\-\/]/g, '').replace(/\s+/g, ' ').trim(); }
    function P1(L){ var p = L.parts || {}; return Object.keys(p).map(function(i){ return Object.assign({ i:i }, p[i]); }).filter(function(x){ return x.t; }); }
    function kind(p, cid){ return window.rcpKind ? window.rcpKind(p, cid) : p.t === 'reg' ? 'reg' : p.t === 'month' || p.t === 'adv' ? 'month' : p.t === 'meals' ? 'meals' : p.t === 'sat' ? 'saturday' : 'x'; }
    function off(L){ return L.cancelled ? r3(L.amount) : r3(L.amountCancelled); }
    function eff(L){ return Math.max(0, r3(num(L.amount) - off(L))); }
    function who(L){ return String(L.qb ? L.by : L.who || L.by || 'الإدارة'); }
    function guest(L){ return !!L.guest || /^dhf_/.test(String(L.cid)); }
    function lim(p, ms){ return new Promise(function(ok, ko){ var t = setTimeout(function(){ ko(new Error('net')); }, ms); p.then(function(v){ clearTimeout(t); ok(v); }, function(e){ clearTimeout(t); ko(e); }); }); }
    function get(p){ var r = db.ref(p); return (r.get ? r.get() : r.once('value')).then(function(s){ return s.val(); }); }
    function css(){
        b.css(); if(E('sjCss')) return; var s = document.createElement('style'); s.id = 'sjCss';
        s.textContent = '.bbx .qm{display:inline-block!important;flex:none;font-size:18px!important;white-space:nowrap}.bbx .qm i{font-style:normal;font-size:12.5px;font-weight:500;color:var(--m)}.bbx .qm.cx{text-decoration:line-through;color:var(--m)}.bbx .r .qm{margin-right:auto}'
            + '.bbx .sjn{display:flex;align-items:center;gap:9px;margin-bottom:11px}.bbx .sjn b{flex:1;text-align:center;font-size:17px;font-weight:700}body .bbx select{width:100%;min-height:46px;margin:0;padding:7px 12px;border:1.5px solid var(--l);border-radius:15px;background:#fff;color:var(--t);font:600 15px/1.4 PrB,PaA,Cairo,sans-serif;-webkit-appearance:none;appearance:none}body .bbx select.on{border-color:var(--a);color:var(--a)}'
            + '.bbx .sjf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.bbx .qh{margin-bottom:11px;padding:15px 18px;border-radius:22px;background:var(--a);color:#fff}.bbx .qh small{display:block;font-size:14.5px}.bbx .qh>b{display:block;font-size:35px;font-weight:700;line-height:1.25}.bbx .qh i{font-style:normal;font-size:16px;font-weight:500}.bbx .dln{display:flex;align-items:center;gap:10px;min-height:40px;font-size:16px}.bbx .dln span{flex:1}.bbx .dln.tt{color:var(--a);font-weight:700}.bbx .dch{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}body .bbx .dch button{width:auto;min-height:44px;padding:7px 15px;border-radius:15px;background:#fff;color:var(--t);font-size:15px;font-weight:600}body .bbx .dch button.on{background:var(--a);color:#fff}.bbx .dfl{display:block;margin:2px 5px 6px;font-size:14.5px;font-weight:700}'
            + 'body .bbx .r.op{align-items:flex-start;cursor:pointer}.bbx .rd{flex:none;width:24px;height:24px;margin-top:2px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--l)}.bbx .r.on .rd{box-shadow:inset 0 0 0 7px var(--a)}';
        document.head.appendChild(s);
    }

    /* ══ البيانات: مرّة كي تتحلّ الصفحة، وبعد كلّ تصحيح ══ */
    function load(){
        ERR = 0; return lim(Promise.all([db.ref(P + 'payLog').once('value'), db.ref(P + 'mealPays').once('value'), db.ref(P + 'payCx').once('value')]).then(function(s){ return s.map(function(x){ return x.val() || {}; }); }), 30000).then(function(r){
            var L = []; CX = r[2]; Object.keys(r[0]).forEach(function(c){ Object.keys(r[0][c] || {}).forEach(function(k){ var x = r[0][c][k]; if(x && typeof x === 'object' && num(x.amount) > 0) L.push(Object.assign({}, x, { id:k, cid:String(x.cid || c) })); }); });
            /* قبل نافذة الخلاص الموحّدة: المعاليم والوجبات القديمة ما عندهمش وصل موحّد. يظهرو في السجلّ برك */
            Object.keys(r[1]).forEach(function(c){ Object.keys(r[1][c] || {}).forEach(function(k){ var x = r[1][c][k]; if(!x || x.payLog || x.fix || !(num(x.amount) > 0)) return; L.push({ id:'o' + k, old:1, cid:c, name:(b.kid(c) || {}).name || '', recNo:x.recNo || '', ts:+x.ts || Date.parse(x.date) || 0, amount:num(x.amount), how:x.how || 'نقداً', by:x.by, who:x.who, parts:[{ t:'meals', amt:num(x.amount), label:'الوجبات' }] }); }); });
            var fp = {}; try{ fp = financePayments || {}; }catch(e){}
            b.STU().forEach(function(s){
                if(!s) return; var add = function(h, p){ if(!h || h.payId || h.fix || !(num(h.amount) > 0)) return; var t = +h.timestamp || pd(h.date); if(!t) return; L.push({ id:'h' + s.id + p.t + (p.mk || '') + t + num(h.amount), old:1, cid:String(s.id), name:s.name || '', recNo:h.recNo || '', ts:t, amount:num(h.amount), how:h.how || 'نقداً', by:h.by, who:h.who, parts:[Object.assign({ amt:num(h.amount) }, p)] }); };
                var X = fp[s.id] || {}; Object.keys(X).forEach(function(mk){ var p = X[mk]; if(!p || !/^\d{4}-\d\d$/.test(mk)) return; var H = p.history ? Object.keys(p.history).map(function(i){ return p.history[i]; }) : [{ amount:p.amount, date:p.date, timestamp:p.timestamp, recNo:p.recNo, payId:p.payId }]; H.forEach(function(h){ add(h, { t:'month', mk:mk, label:'معلوم ' + mLbl(mk) }); }); });
                var R = (s.registrationFee || {}).payments || []; Object.keys(R).forEach(function(i){ add(R[i], { t:'reg', label:'معلوم الترسيم' }); });
            });
            A = L.sort(function(x, y){ return num(y.ts) - num(x.ts); }); b.draw();
        }, function(){ ERR = 1; b.draw(); });
    }
    function pd(t){ var m = String(t || '').match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/); if(m) return new Date(+m[3], m[2] - 1, +m[1], 12).getTime(); return Date.parse(t) || 0; }

    /* ══ الفلتر ══ */
    function span(){
        var d = new Date(F.d + 'T12:00:00'), a, z, t;
        if(F.r === 'd'){ a = z = F.d; t = F.d === b.today() ? 'اليوم' : dl(F.d); }
        else if(F.r === 'w'){ var g = (d.getDay() + 6) % 7, s = new Date(d); s.setDate(d.getDate() - g); a = b.iso(s); s.setDate(s.getDate() + 6); z = b.iso(s); t = dm(a) + ' لـ ' + dm(z); }
        else if(F.r === 'y'){ a = F.d.slice(0, 4) + '-01-01'; z = F.d.slice(0, 4) + '-12-31'; t = F.d.slice(0, 4); }
        else { a = F.d.slice(0, 7) + '-01'; z = F.d.slice(0, 7) + '-31'; t = mLbl(F.d.slice(0, 7)); }
        return { a:a, z:z, t:t };
    }
    function mv(n){ var d = new Date(F.d + 'T12:00:00'); if(F.r === 'd') d.setDate(d.getDate() + n); else if(F.r === 'w') d.setDate(d.getDate() + 7 * n); else if(F.r === 'y') d.setFullYear(d.getFullYear() + n); else { d.setDate(1); d.setMonth(d.getMonth() + n); } var i = b.iso(d); F.d = i > b.today() ? b.today() : i; F.n = 50; b.draw(); }
    function nrm(x){ return String(x || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase().trim(); }
    function pick(all){
        var s = span(), z = nrm(F.q); return (A || []).filter(function(L){ var i = b.iso(new Date(num(L.ts))); if(i < s.a || i > s.z) return false; if(all) return true;
            if(z && nrm(L.name).indexOf(z) === -1 && nrm(L.recNo).indexOf(z) === -1) return false; if(F.w && who(L) !== F.w) return false; if(F.h && (L.how || 'نقداً') !== F.h) return false; if(F.c && (F.c === 'g') !== guest(L)) return false;
            if(F.k && !P1(L).some(function(p){ return kind(p, L.cid) === F.k; })) return false; if(F.s && (F.s === 'cx' ? !off(L) : F.s === 'ok' ? off(L) > 0 : !(L.howLog))) return false; return true; });
    }
    /* كي تختار نوع: نحسبو سطورو برك، موش الوصل الكلّ */
    function val(L){ if(!F.k) return eff(L); if(L.cancelled) return 0; return r3(P1(L).reduce(function(a, p){ return a + (kind(p, L.cid) === F.k && !p.cancelled ? num(p.amt) : 0); }, 0)); }
    function sel(k, o, cur){ return '<select aria-label="' + o[0][1] + '" class="' + (cur ? 'on' : '') + '" onchange="SJL.f(\'' + k + '\',this.value)">' + o.map(function(z){ return '<option value="' + esc(z[0]) + '"' + (z[0] === cur ? ' selected' : '') + '>' + esc(z[1]) + '</option>'; }).join('') + '</select>'; }
    function lrow(L){
        var P0 = P1(L), k = P0.length ? kind(P0[0], L.cid) : 'x', c = KD[k] || KD.x, o = off(L), ks = P0.map(function(p){ return (KD[kind(p, L.cid)] || KD.x)[0]; }).filter(function(x, i, a){ return a.indexOf(x) === i; });
        return row(L.cancelled ? 'undo-2' : c[1], L.cancelled ? 'n' : c[2], esc(L.name || 'بلا إسم'), esc(ks.join('، ')) + '، ' + esc(b.first(who(L))) + ' ' + b.HM(L.ts) + (L.how && L.how !== 'نقداً' ? '، ' + esc(L.how) : '') + (guest(L) ? '، طفل ضيف' : '') + (L.cancelled ? '. <b style="display:inline;font-size:13.5px;color:#c4304f">تلغى</b>' : o ? '. <b style="display:inline;font-size:13.5px;color:#a85605">ترجّع منو ' + f1(o) + '</b>' : ''), L.cancelled ? M(L.amount, 'cx') : M(F.k ? val(L) : eff(L)), 'SJL.op(' + q(L.id) + ')');
    }
    function pHome(){
        css(); var s = span(), h = '<div class="tb">' + [['d','نهار'],['w','جمعة'],['m','شهر'],['y','عام']].map(function(z){ return '<button type="button" class="' + (F.r === z[0] ? 'on' : '') + '" onclick="SJL.f(\'r\',\'' + z[0] + '\')">' + z[1] + '</button>'; }).join('') + '</div>'
            + '<div class="sjn"><button type="button" class="ic" aria-label="قبل" onclick="SJL.mv(-1)">' + b.svg('chevron-right') + '</button><b>' + s.t + '</b><button type="button" class="ic" aria-label="بعد"' + (s.z >= b.today() ? ' disabled' : '') + ' onclick="SJL.mv(1)">' + b.svg('chevron-left') + '</button></div>';
        if(ERR) return { t:'سجلّ القبض', h:h + b.empty('ما تحمّلش. ثبّت الأنترنت.') + '<div class="one">' + B('عاود', 'SJL.re()', 'l') + '</div>' };
        if(!A) return { t:'سجلّ القبض', h:h + b.empty('نجيبو في الوصولات…') };
        var Z = pick(1), W = {}; Z.forEach(function(L){ W[who(L)] = 1; }); if(F.w) W[F.w] = 1;
        h += '<input id="sjQ" type="search" placeholder="إسم الطفل ولّا رقم الوصل" autocomplete="off" value="' + esc(F.q) + '" oninput="SJL.q(this.value)">'
            + '<div class="sjf">' + sel('k', [['','كلّ الأنواع']].concat(Object.keys(KD).map(function(k){ return [k, KD[k][0]]; })), F.k) + sel('w', [['','شكون قبض']].concat(Object.keys(W).sort().map(function(w){ return [w, w]; })), F.w) + sel('h', [['','كيفاش خلّص']].concat(HOW.map(function(w){ return [w, w]; })), F.h) + sel('s', [['','كلّ الحالات'],['ok','عادي'],['cx','ملغى ولّا مرجّع'],['how','تبدّلت طريقتو']], F.s) + sel('c', [['','كلّ الأطفال'],['k','المرسّمين'],['g','الضيوف']], F.c) + ((F.q || F.w || F.k || F.h || F.s || F.c) ? B('نحّي الفلاتر', 'SJL.clr()', 'l') : '<span></span>') + '</div><div id="sjL">' + listH() + '</div>';
        h += '<h4>أخرى</h4><div class="c">' + row('undo-2', '', 'التصحيحات والترجيعات', Object.keys(CX).length ? Object.keys(CX).length + ' مسجّلين بالسبب وشكون عملهم' : 'ما فمّا حتّى واحد', b.svg('chevron-left', 20), 'SJL.cxs()') + row('printer', '', 'الوصولات والطباعة', 'اللي تستنّى الطابعة، والنسخ', b.svg('chevron-left', 20), 'SJL.go(\'rcpOpen\')') + row('history', '', 'السجلّ القديم', 'يومي وشهري، المعاليم والترسيم', b.svg('chevron-left', 20), 'SJL.go(\'openLedgerOld\')') + '</div>';
        return { t:'سجلّ القبض', s:'كلّ الوصولات في بلاصة وحدة', h:h };
    }
    function listH(){
        var L = pick(), t = r3(L.reduce(function(a, x){ return a + val(x); }, 0)), H = {}, W = {}, nx = 0, xs = 0;
        L.forEach(function(x){ var v = val(x); if(v){ H[x.how || 'نقداً'] = r3(num(H[x.how || 'نقداً']) + v); W[who(x)] = r3(num(W[who(x)]) + v); } var o = off(x); if(o){ nx++; xs = r3(xs + o); } });
        var h = '<div class="qh"><small>' + (F.k ? KD[F.k][0] + '، ' : '') + (L.length === 1 ? 'وصل واحد' : L.length === 2 ? 'زوز وصولات' : L.length + (L.length < 11 && L.length ? ' وصولات' : ' وصل')) + '</small><b>' + f1(t) + ' <i>د.ت</i></b>' + (nx ? '<small>تلغى ولّا ترجّع: ' + f1(xs) + ' د.ت، موش محسوبين</small>' : '') + '</div>';
        if(Object.keys(H).length > 1 || Object.keys(W).length > 1) h += '<div class="c" style="padding:7px 15px">' + (Object.keys(H).length > 1 ? Object.keys(H).map(function(k){ return '<div class="dln"><span>' + esc(k) + '</span>' + M(H[k]) + '</div>'; }).join('') : '') + (Object.keys(W).length > 1 ? Object.keys(W).sort(function(x, y){ return W[y] - W[x]; }).map(function(k){ return '<div class="dln"><span>قبضها ' + esc(k) + '</span>' + M(W[k]) + '</div>'; }).join('') : '') + '</div>';
        var by = {}, ds = []; L.slice(0, F.n).forEach(function(x){ var i = b.iso(new Date(num(x.ts))); if(!by[i]){ by[i] = []; ds.push(i); } by[i].push(x); });
        ds.forEach(function(i){ h += '<h4>' + (i === b.today() ? 'اليوم' : dl(i)) + '</h4><div class="c">' + by[i].map(lrow).join('') + '</div>'; });
        if(!L.length) h += b.empty('ما لقينا حتّى وصل بالاختيار هذا.'); else if(L.length > F.n) h += '<div class="one">' + B('زيد ' + Math.min(50, L.length - F.n) + ' أقدم', 'SJL.more()', 'l') + '</div>'; return h;
    }
    function open(o){ if(!window._isAdmin) return; if(o && o.w){ F = { r:'m', d:b.today(), q:'', w:o.w, k:'', h:'', s:'', c:'', n:50 }; } b.page(pHome); load(); }
    function pCxs(){
        css(); var KT = { ret:['ترجيع','undo-2','x'], re:['تصحيح، يتعاود يتسجّل','pencil','o'], err:['تسجّل بالغلط','trash-2','o'], how:['تبدّلت الطريقة','wallet',''] }, L = Object.keys(CX).map(function(k){ return CX[k]; }).filter(Boolean).sort(function(x, y){ return y.ts - x.ts; });
        return { t:'التصحيحات والترجيعات', s:'ما يتفسخ منهم شي', h:L.length ? '<div class="c">' + L.slice(0, 150).map(function(x){ var k = KT[x.k] || KT.err; return row(k[1], k[2], esc(x.nm) + '، وصل ' + esc(x.no), k[0] + (x.k === 'how' ? ' من ' + esc(x.how) + ' لـ ' + esc(x.to) : '') + '. «' + esc(x.w) + '». ' + esc(x.by) + '، ' + dm(b.iso(new Date(x.ts))) + ' ' + b.HM(x.ts), M(x.a), 'SJL.op(' + q(x.pid) + ')'); }).join('') + '</div>' : b.empty('ما فمّا حتّى تصحيح.') };
    }
    function cxs(){ b.page(pCxs, function(){ b.page(pHome); return false; }); }

    /* ══ وصل واحد ══ */
    function find(id){ return (A || []).filter(function(x){ return x.id === id; })[0]; }
    function lines(L){ return P1(L).map(function(p){ return '<div class="dln"><span' + (L.cancelled || p.cancelled ? ' style="text-decoration:line-through;color:var(--m)"' : '') + '>' + esc(clean(p.label) || (KD[kind(p, L.cid)] || KD.x)[0]) + (p.det ? '<small style="display:block;color:var(--m);font-size:13px">' + esc(clean(p.det)) + '</small>' : '') + '</span>' + M(p.amt, L.cancelled || p.cancelled ? 'cx' : '') + '</div>'; }).join(''); }
    function op(id){
        css(); var L = find(id); if(!L) return b.toast('الوصل هذا ما لقيناهش', 1); var hl = L.howLog || {};
        b.sheet('<h3>' + esc(L.name || '') + '، ' + f1(L.amount) + ' د.ت</h3><div class="sub">وصل ' + esc(L.recNo || 'بلا رقم') + '، ' + dl(b.iso(new Date(num(L.ts)))) + ' ' + b.HM(L.ts) + '. قبضها ' + esc(who(L)) + '، ' + esc(L.how || 'نقداً') + (L.chq ? ' رقم ' + esc(L.chq) : '') + (guest(L) ? '. طفل ضيف' : '') + '</div>'
            + (L.cancelled ? '<div class="w x">تلغى' + (L.cancelledAt ? ' ' + dm(b.iso(new Date(L.cancelledAt))) : '') + (L.cancelledBy ? '، ' + esc(L.cancelledBy) : '') + ': «' + esc(L.cancelReason || '') + '»</div>' : off(L) ? '<div class="w o">تنحّى منو ' + f1(off(L)) + ' د.ت: «' + esc(L.cancelNote || '') + '»</div>' : '') + Object.keys(hl).map(function(k){ var x = hl[k]; return '<div class="w n">الطريقة تبدّلت من ' + esc(x.from) + ' لـ ' + esc(x.to) + '، ' + esc(x.by) + ': «' + esc(x.w) + '»</div>'; }).join('')
            + '<div class="c" style="padding:7px 15px">' + lines(L) + (off(L) ? '<div class="dln tt"><span>يتحسب</span>' + M(eff(L)) + '</div>' : '') + '</div><div class="one">'
            + (L.old ? '<div class="sub" style="margin:0 4px">خلاص قديم بلا وصل موحّد. تصحيحو من حساب الطفل.</div>' : B('اطبع نسخة', 'SJL.pr(' + q(id) + ')', 'l', 'printer') + (L.cancelled ? '' : B('صلّح ولّا رجّع الفلوس', 'SJL.fix(' + q(id) + ')', '', 'undo-2') + (L.qb ? '' : B('غلطت في طريقة الخلاص', 'SJL.how(' + q(id) + ')', 'l', 'wallet'))))
            + (guest(L) || b.kid(L.cid) ? B(guest(L) ? 'بطاقة الضيف' : 'حساب الطفل', 'SJL.acc(' + q(L.cid) + ')', 'l', 'baby') : '') + '</div>');
    }
    function pr(id){ var L = find(id); if(!L) return; window.bbX(); if(window.rcpForget) window.rcpForget(id, L); if(window.rcpIs && window.rcpIs(L)) return window.rcpPrint(L.cid, id, 1); if(window.upPrint) window.upPrint(L.cid, id); }
    function acc(c){ window.bbX(); if(/^dhf_/.test(c)) return window.dhfOpen && window.dhfOpen(c); b.shut(); if(window.upOpen) window.upOpen(c); }

    /* ══ التصحيح والترجيع ══
       ret = رجّعنا الفلوس للوليّ • re = غلطة، نعاودو نسجّلوه صحيح • err = تسجّل بالغلط، ما فمّاش فلوس
       الدين يرجع كيما كان قبل الخلاص. الكاسة: كان الخلاص اليوم يتنحّى من مجموع اليوم؛ كان قديم تتسجّل «خرجت من الكاسة» اليوم */
    var WH = { ret:['الوليّ ألغى','خلّص مرّتين','خلّص أكثر'], re:['طفل آخر','مبلغ غالط','نوع غالط'], err:['ضغطة بالغلط','تجربة'] };
    function heldOp(L){ return L.qb ? get(T + '_qabd/' + L.qb) : Promise.resolve(null); }
    function fix(id){
        var L = find(id); if(!L || L.old || L.cancelled) return; if(LK) return; window.bbX();
        heldOp(L).then(function(o){
            if(o && o.ap && +o.ap.left && !o.ap.lx) return b.toast('القبضة هذي فيها مبلغ زايد يستنّى قرارك في «القبض». قرّر فيه قبل', 1);
            var P0 = P1(L).filter(function(p){ return !p.cancelled; }); S = { id:id, L:L, o:o, k:'ret', w:'', ix:P0.map(function(p){ return p.i; }) }; fixD();
        }, function(){ b.toast('السيرفر ما جاوبش. عاود', 1); });
    }
    function sumS(){ return r3(P1(S.L).reduce(function(a, p){ return a + (S.ix.indexOf(p.i) !== -1 ? num(p.amt) : 0); }, 0)); }
    function cashT(){
        var L = S.L, a = f1(sumS()) + ' د.ت', td = b.iso(new Date(num(L.ts))) === b.today(), h = S.o && !S.o.ho;
        if((L.how || 'نقداً') !== 'نقداً') return 'الخلاص كان ' + esc(L.how) + ': الكاسة ما تتبدّلش.' + (S.k === 'ret' ? ' رجّع الفلوس للوليّ بنفس الطريقة.' : '');
        if(h) return a + ' يتنحّاو من عهدة ' + esc(b.first(S.o.by)) + '.' + (S.k === 're' ? ' كان الفلوس عندها، خوذهم منها قبل ما تعاود تسجّل.' : '');
        if(S.k === 'err') return td && !L.qb ? a + ' يتنحّاو من مجموع الكاسة اليوم.' : 'الكاسة ما تتبدّلش: الجرد متاع هاك النهار صار.';
        return td && !L.qb ? a + ' يتنحّاو من مجموع الكاسة اليوم.' : 'تتسجّل ' + a + ' خرجت من الكاسة اليوم.';
    }
    function fixD(){
        var L = S.L, P0 = P1(L).filter(function(p){ return !p.cancelled; }), O = [['ret','رجّعنا الفلوس للوليّ','الوليّ خذا فلوسو'],['re','غلطة، نعاودو نسجّلوه صحيح','طفل آخر، مبلغ آخر ولّا نوع آخر']].concat(S.o && S.o.ho ? [] : [['err','تسجّل بالغلط','ما دخلت حتّى فلوس']]), od = (E('sjW') || {}).value;
        if(od != null) S.w = od;
        b.sheet('<h3>نصلّحو وصل ' + esc(L.recNo) + '</h3><div class="sub">' + esc(L.name) + '، ' + f1(L.amount) + ' د.ت. الوصل يقعد في السجلّ، وما يتفسخ شي.</div><div class="c">' + O.map(function(z){ return '<div class="r op' + (S.k === z[0] ? ' on' : '') + '" role="radio" aria-checked="' + (S.k === z[0]) + '" tabindex="0" onclick="SJL.s(\'k\',\'' + z[0] + '\')"><span class="rd"></span><div><b>' + z[1] + '</b><small>' + z[2] + '</small></div></div>'; }).join('') + '</div>'
            + (P0.length > 1 ? '<div class="dfl">شنوّة يتنحّى؟</div><div class="c">' + P0.map(function(p){ return '<label class="r" style="cursor:pointer"><input type="checkbox"' + (S.ix.indexOf(p.i) !== -1 ? ' checked' : '') + ' onchange="SJL.ix(\'' + p.i + '\',this.checked)"><div><b>' + esc(clean(p.label)) + '</b></div>' + M(p.amt) + '</label>'; }).join('') + '</div>' : '')
            + '<div class="dfl">علاش؟</div><div class="dch">' + WH[S.k].map(function(w){ return '<button type="button" class="' + (S.w === w ? 'on' : '') + '" onclick="SJL.s(\'w\',' + q(w) + ')">' + w + '</button>'; }).join('') + '</div><input id="sjW" maxlength="150" placeholder="ولّا اكتب السبب" autocomplete="off" value="' + esc(S.w) + '">'
            + '<div class="w n">الدين يرجع على ' + esc(b.first(L.name)) + ' كيما كان قبل الخلاص. ' + cashT() + '</div><div class="one">' + B(S.k === 'ret' ? 'رجّعت ' + f1(sumS()) + ' د.ت، سجّل' : 'نحّي ' + f1(sumS()) + ' د.ت', 'SJL.fgo()', 'rr', 'check') + B('رجوع', 'bbX()', 'l') + '</div>');
    }
    function bad(m){ var e = new Error('stop'); e.tx = m; return e; }
    /* شنوّة يتبدّل بالضبط: نقراو كلّ سطر من السيرفر توّا */
    function plan(L, PS, u, n){
        var no = L.recNo || '', c = L.cid, pid = L.id, dA = new Date(n).toLocaleDateString('ar-TN'), tA = b.HM(n), note = 'تصحيح: وصل ' + no + ' تلغى';
        return PS.reduce(function(ch, p){ return ch.then(function(){
            var a = r3(p.amt);
            if(p.t === 'reg'){
                var s = b.kid(c); if(!s) throw bad('الطفل ما عادش موجود: ما ننجّموش نرجّعو الترسيم'); var rp = P + 'students/' + (s.firebaseKey || s.id) + '/registrationFee';
                return get(rp).then(function(r){ var H = (r || {}).payments || {}, V = Object.keys(H).map(function(i){ return H[i]; }).filter(Boolean); if(!V.some(function(h){ return h.payId === pid || (no && h.recNo === no); })) throw bad('خلاص الترسيم هذا تبدّل من بلاصة أخرى. صلّحو من ملفّ الطفل'); V = V.concat([{ amount:-a, date:dA, time:tA, timestamp:n, fix:true, note:note, recNo:no }]); u[rp + '/payments'] = V; u[rp + '/advance'] = r3(V.reduce(function(x, y){ return x + num(y.amount); }, 0)); });
            }
            if(p.t === 'month' || p.t === 'adv'){
                var mp = P + 'payments/' + c + '/' + p.mk; return get(mp).then(function(m){
                    m = m || {}; if(num(m.amount) + 0.0005 < a) throw bad('معلوم ' + mLbl(p.mk) + ' تنقل منو مبلغ قبل («صلّح خلاص»). رجّعو لبلاصتو الأوّل، وبعد عاود'); var H = m.history ? Object.keys(m.history).map(function(i){ return m.history[i]; }).filter(Boolean) : num(m.amount) > 0 ? [{ amount:num(m.amount), date:m.date || '', time:m.time || '' }] : [], t = r3(num(m.amount) - a), fee = 0, s = b.kid(c); try{ fee = s ? num(window.ptaFee ? window.ptaFee(s, p.mk) : s.fin.fee) : 0; }catch(e){}
                    H.push({ amount:-a, date:dA, time:tA, timestamp:n, fix:true, note:note, recNo:no }); u[mp + '/amount'] = t; u[mp + '/paid'] = t > 0.0005 && t >= fee - 0.0005; u[mp + '/history'] = H; if(m.recNo === no) u[mp + '/recNo'] = null;
                });
            }
            if(p.t === 'meals'){
                if(!p.mp) throw bad('الوجبات متاع الوصل هذا ما عندهاش تفصيل. صلّحها من حساب الوجبات'); var qp = P + 'mealPays/' + c + '/' + p.mp;
                return get(qp).then(function(m){
                    var AL = m && m.alloc ? Object.keys(m.alloc).map(function(i){ return m.alloc[i]; }).filter(Boolean) : []; if(!AL.length || Math.abs(AL.reduce(function(x, y){ return x + num(y.amt); }, 0) - a) > 0.002) throw bad('الوجبات متاع الوصل هذا ما عندهاش تفصيل كامل. صلّحها من حساب الوجبات');
                    return Promise.all(AL.map(function(z){ return get(P + 'mealOrders/' + z.iso + '/' + c + '/' + z.key); })).then(function(O){
                        AL.forEach(function(z, i){ var o = O[i], z0 = P + 'mealOrders/' + z.iso + '/' + c + '/' + z.key + '/', w = num(z.amt); if(!o || typeof o !== 'object') throw bad('وجبة ' + dm(z.iso) + ' ما عادش موجودة'); if(o.cxDec || o.movedTo || o.moved) throw bad('وجبة ' + dm(z.iso) + ' تلغات وتقرّر في فلوسها قبل'); if(o.status === 'cancelled') throw bad('وجبة ' + dm(z.iso) + ' ملغية وخالصة. قرّر في فلوسها من صفحة الوجبات');
                            var full = o.priceFull != null ? num(o.priceFull) : num(o.price), had = o.settled ? full : num(o.partPaid), left = r3(had - w); if(left < -0.002) throw bad('حساب وجبة ' + dm(z.iso) + ' تبدّل من بلاصة أخرى');
                            u[z0 + 'settled'] = null; u[z0 + 'settledAt'] = null; u[z0 + 'payId'] = null; if(left > 0.0005){ u[z0 + 'price'] = r3(full - left); u[z0 + 'partPaid'] = left; u[z0 + 'priceFull'] = full; } else { u[z0 + 'price'] = full; u[z0 + 'partPaid'] = null; u[z0 + 'priceFull'] = null; u[z0 + 'partAt'] = null; } });
                        u[qp + '/was'] = num(m.amount); u[qp + '/amount'] = 0; u[qp + '/cancelled'] = true; u[qp + '/cancelledAt'] = n;
                    });
                });
            }
            if(p.t === 'sat'){
                var ST = p.sat ? Object.keys(p.sat).map(function(i){ return p.sat[i]; }).filter(Boolean) : []; if(!ST.length) throw bad('السبت متاع الوصل هذا ما عندوش تفصيل. صلّحو من حساب السبت');
                return Promise.all(ST.map(function(z){ return get(P + 'extras/' + c + '/' + z.mk + '/' + z.id); })).then(function(X){ ST.forEach(function(z, i){
                    var x = X[i], e = P + 'extras/' + c + '/' + z.mk + '/' + z.id + '/', w = num(z.amt); if(!x) throw bad('السبت متاع الوصل هذا ما عادش موجود'); if(x.cancelled) throw bad('السبت هذا تلغى وتقرّر في فلوسو قبل');
                    var pl = 0, L0 = x.pl || {}; Object.keys(L0).forEach(function(k){ pl += num(L0[k].a); }); var full = x.priceFull != null ? num(x.priceFull) : num(x.amount), had = x.paid ? full : num(x.partPaid), left = r3(had - w); if(left < -0.002) throw bad('حساب السبت تبدّل من بلاصة أخرى');
                    u[e + 'paid'] = false; ['paidAt','paidWith','recNo'].forEach(function(k){ u[e + k] = null; }); if(L0[pid]){ u[e + 'pl/' + pid + '/was'] = num(L0[pid].a); u[e + 'pl/' + pid + '/a'] = 0; }
                    if(left > 0.0005){ u[e + 'amount'] = r3(full - left); u[e + 'partPaid'] = left; u[e + 'priceFull'] = full; } else { u[e + 'amount'] = full; u[e + 'partPaid'] = null; u[e + 'priceFull'] = null; }
                }); });
            }
            if(p.t === 'extra' && p.mk && p.id){
                var e = P + 'extras/' + c + '/' + p.mk + '/' + p.id; return get(e).then(function(x){
                    if(!x) throw bad('«' + clean(p.label) + '» ما عادش موجود في الحساب'); if(x.cancelled) throw bad('«' + clean(p.label) + '» تلغى وتقرّر في فلوسو قبل'); if(x.paid !== true || (x.recNo && no && x.recNo !== no) || Math.abs(num(x.amount) - a) > 0.002) throw bad('«' + clean(p.label) + '» تبدّل من بلاصة أخرى. صلّحو من حساب الطفل');
                    u[e + '/paid'] = false; ['paidAt','paidWith','recNo'].forEach(function(k){ u[e + '/' + k] = null; }); if(x.partOf || / — دفعة$/.test(String(x.label || ''))) u[e + '/label'] = String(x.label || '').replace(/ — (دفعة|تسبقة)$/, '') + ' — الباقي';
                });
            }
            throw bad('«' + (clean(p.label) || 'سطر') + '» ما يتصلّحش من هوني');
        }); }, Promise.resolve());
    }
    function lock(L){ return db.ref(P + 'payLog/' + L.cid + '/' + L.id + '/cxL').transaction(function(v){ return v && now() - num(v) < 60000 ? undefined : now(); }, null, false).then(function(r){ if(!r || !r.committed) throw bad('واحد آخر يصلّح في نفس الوصل توّا'); }); }
    function unlock(L){ return db.ref(P + 'payLog/' + L.cid + '/' + L.id + '/cxL').remove().catch(function(){}); }
    /* دفتر الحركات يسجّل اللي جا بعد ضغطة بأقلّ من 10 ثواني. القراية من السيرفر تنجّم تطوّل، والتصحيح لازم يدخل في التسكير ديما */
    function mine(){ try{ document.dispatchEvent(new Event('keydown')); }catch(e){} }
    function busy(t){ var x = document.querySelector('#bbS .one button'); if(x){ x.disabled = true; x.textContent = t; } }
    function fgo(){
        if(LK || !S) return; var w = String((E('sjW') || {}).value || '').trim(); if(w.length < 3) return b.toast('اكتب السبب', 1); if(!S.ix.length) return b.toast('اختار شنوّة يتنحّى', 1); if(!b.net()) return b.toast('ما فماش أنترنت: ما يتبدّل شي', 1);
        LK = 1; busy('نصلّحو في السيرفر…'); var s = S, L0 = s.L, lp = P + 'payLog/' + L0.cid + '/' + L0.id, n = now(), id = db.ref(P + 'payCx').push().key, sum = 0, sent = 0, got = 0;
        lim(lock(L0), 9000).then(function(){ got = 1; return lim(Promise.all([get(lp), heldOp(L0), L0.qb ? get(T + '_qabdX/' + L0.qb) : null]), 12000); }).then(function(r){
            var L = r[0], o = r[1], u = {}; if(!L || L.cancelled) throw bad('الوصل هذا تلغى قبل'); L = Object.assign({}, L, { id:L0.id, cid:L0.cid }); if(!!(o && o.ho) !== !!(s.o && s.o.ho)) throw bad('الفلوس تسلّمت توّا. عاود من جديد');
            var AP = P1(L), PS = AP.filter(function(p){ return s.ix.indexOf(p.i) !== -1; }); if(PS.length !== s.ix.length || PS.some(function(p){ return p.cancelled; })) throw bad('الوصل تبدّل توّا. عاود من جديد');
            sum = r3(PS.reduce(function(x, p){ return x + num(p.amt); }, 0)); var all = AP.every(function(p){ return p.cancelled || s.ix.indexOf(p.i) !== -1; }), cash = (L.how || 'نقداً') === 'نقداً', td = b.iso(new Date(num(L.ts))) === b.today(), by = b.who(), out = false;
            return lim(plan(L, PS, u, n), 25000).then(function(){
                if(all){ u[lp + '/cancelled'] = true; u[lp + '/cancelledAt'] = n; u[lp + '/cancelReason'] = w; u[lp + '/cancelledBy'] = by; } else { PS.forEach(function(p){ u[lp + '/parts/' + p.i + '/cancelled'] = true; }); u[lp + '/amountCancelled'] = r3(num(L.amountCancelled) + sum); u[lp + '/cancelNote'] = w; }
                u[lp + '/cxK'] = s.k; u[lp + '/cxId'] = id; u[lp + '/cxL'] = null;
                /* الكاسة */
                if(cash && L.qb && o){ if(!o.ho) u[T + '_qabdH/' + o.uid + '/v'] = SV.increment(-Math.round(sum * 1000)); else if(s.k !== 'err') out = true; u[T + '_qabd/' + L.qb + '/cx'] = { k:s.k, w:w, by:by, t:n, a:Math.round(sum * 1000) + num((o.cx || {}).a) }; if(r[2] && !r[2].st){ u[T + '_qabdX/' + L.qb + '/st'] = 'seen'; u[T + '_qabdX/' + L.qb + '/by2'] = by; u[T + '_qabdX/' + L.qb + '/t2'] = n; } }
                else if(cash){ if(td) u[lp + '/offCash'] = r3(num(L.offCash) + sum); else if(s.k !== 'err') out = true; }
                if(out) u[P + 'cashDrawer/log/' + b.today() + '/cx_' + id] = { at:n, why:'refund', amt:sum, note:(s.k === 'ret' ? 'ترجيع' : 'تصحيح، يتعاود يتسجّل') + ' وصل ' + (L.recNo || ''), name:L.name || '', by:by, dev:'phone', cx:id };
                u[P + 'payCx/' + id] = { cid:String(L.cid), pid:L.id, no:L.recNo || '', nm:L.name || '', k:s.k, a:sum, w:w, by:by, uid:b.uid(), ts:n, how:L.how || 'نقداً', ls:PS.map(function(p){ return clean(p.label); }).join('، ').slice(0, 200), out:out || null, td:(cash && td && !L.qb) || null };
                if(L.fam) u[P + 'parentNotifs/' + L.fam + '/_rcp/' + L.id + '/cx'] = { t:n, a:sum, all:all || null };
                sent = 1; mine(); return lim(db.ref().update(u), 15000).then(function(){ return L; });
            });
        }).then(function(L){
            LK = 0; S = null; window.bbX(); if(window.rcpForget) window.rcpForget(L.id); if(L.fam) try{ b.pn(b.kid(L.cid) || { id:L.cid, familyId:L.fam }, s.k === 'ret' ? 'رجعولك ' + f1(sum) + ' د.ت' : 'تصحيح في وصل ' + (L.recNo || ''), (L.name || '') + ': وصل ' + (L.recNo || '') + (s.k === 'ret' ? ' ترجّعت فلوسو' : ' تلغى خاطر تسجّل بالغلط') + '. الحساب في التطبيقة تحيّن.', '↩️', 'cx_' + id); }catch(e){}
            if(s.k === 're') again(L, sum); else if(s.k === 'ret' && (L.how || 'نقداً') === 'نقداً' && !(s.o && !s.o.ho)) b.sheet('<h3>تسجّل الترجيع: ' + f1(sum) + ' د.ت</h3><div class="sub">' + esc(L.name || '') + '، وصل ' + esc(L.recNo || '') + '. محسوبين ديجا في الكاسة، ما تعاودش تسجّلهم.</div><div class="one">' + (window.cxOpen ? B('افتح الكاسة', 'SJL.kx(' + q(L.recNo || '') + ')', '', 'wallet') : '') + B('تمام', 'bbX()', 'l') + '</div>'); else b.toast(s.k === 'ret' ? 'تسجّل الترجيع: ' + f1(sum) + ' د.ت' : 'تنحّى ' + f1(sum) + ' د.ت'); load();
        }, function(e){
            LK = 0; if(got && !sent) unlock(L0); window.bbX(); if(e && e.tx) return b.sheet('<h3>ما تبدّل شي</h3><div class="sub">' + esc(e.tx) + '.</div><div class="one">' + (b.kid(L0.cid) ? B('حلّ حساب الطفل', 'SJL.acc(' + q(L0.cid) + ')', '', 'baby') : '') + B('فهمت', 'bbX()', 'l') + '</div>');
            b.toast(sent ? 'السيرفر ما جاوبش. حدّث الصفحة وشوف الوصل قبل ما تعاود' : 'ما تبدّل شي: السيرفر ما جاوبش. عاود', 1); if(sent) setTimeout(load, 4000);
        });
    }
    /* نعاودو نسجّلوه صحيح: نفس نافذة الخلاص */
    var AG = null;
    function again(L, a){ AG = { a:a, q:'' }; b.sheet('<h3>تنحّى. سجّلو صحيح توّا</h3><div class="sub">' + f1(a) + ' د.ت. لشكون؟</div><div class="one">' + (b.kid(L.cid) ? B('نفس الطفل: ' + esc(b.first(L.name)), 'SJL.ag(' + q(L.cid) + ')', '', 'baby') : '') + '</div><input id="sjA" type="search" placeholder="طفل آخر: اكتب إسمو" autocomplete="off" oninput="SJL.aq(this.value)"><div id="sjAL"></div><div class="one">' + B('بعد', 'bbX()', 'l') + '</div>'); }
    function aq(v){ var z = nrm(v), e = E('sjAL'); if(!e) return; var L = z.length < 2 ? [] : b.STU().filter(function(s){ return s && !s.archived && nrm(s.name).indexOf(z) !== -1; }).slice(0, 8); e.innerHTML = L.length ? '<div class="c">' + L.map(function(s){ return row('baby', '', esc(s.name), esc(b.nick((s.life || {}).cls)), '', 'SJL.ag(' + q(s.id) + ')'); }).join('') + '</div>' : ''; }
    function ag(c){ var a = AG && AG.a; window.bbX(); b.shut(); if(window.upOpen) window.upOpen(c, { amt:a }); }

    /* ══ طريقة الخلاص غالطة (نقداً موش شيك…) ══ */
    var W1 = null;
    function how(id){ var L = find(id); if(!L || L.old || L.cancelled || L.qb) return; W1 = { id:id, L:L, to:HOW.filter(function(x){ return x !== (L.how || 'نقداً'); })[0], w:'' }; howD(); }
    function howD(){ var L = W1.L, c0 = (E('sjC') || {}).value || ''; b.sheet('<h3>كيفاش خلّص بالحقّ؟</h3><div class="sub">' + esc(L.name) + '، وصل ' + esc(L.recNo) + '، ' + f1(eff(L)) + ' د.ت. مسجّل توّا: ' + esc(L.how || 'نقداً') + '.</div><div class="dch">' + HOW.filter(function(x){ return x !== (L.how || 'نقداً'); }).map(function(x){ return '<button type="button" class="' + (W1.to === x ? 'on' : '') + '" onclick="SJL.ht(' + q(x) + ')">' + x + '</button>'; }).join('') + '</div>' + (W1.to === 'شيك' ? '<input id="sjC" inputmode="numeric" maxlength="20" placeholder="رقم الشيك" autocomplete="off" value="' + esc(c0) + '">' : '') + '<div class="w n">المبلغ والحساب ما يتبدّلوش. مجموع الكاسة متاع ' + (b.iso(new Date(num(L.ts))) === b.today() ? 'اليوم' : dm(b.iso(new Date(num(L.ts))))) + ' يتصلّح وحدو.</div><div class="one">' + B('بدّل الطريقة', 'SJL.hgo()', '', 'check') + B('رجوع', 'bbX()', 'l') + '</div>'); }
    function hgo(){
        if(LK || !W1) return; var c = String((E('sjC') || {}).value || '').trim(), to = W1.to, L0 = W1.L; if(to === 'شيك' && !c) return b.toast('اكتب رقم الشيك', 1); if(!b.net()) return b.toast('ما فماش أنترنت: ما يتبدّل شي', 1); LK = 1; busy('نبدّلو…');
        var lp = P + 'payLog/' + L0.cid + '/' + L0.id, n = now(), id = db.ref(P + 'payCx').push().key, got = 0, sent = 0;
        lim(lock(L0), 9000).then(function(){ got = 1; return lim(get(lp), 9000); }).then(function(L){
            if(!L || L.cancelled) throw bad('الوصل هذا تلغى قبل'); var fr = L.how || 'نقداً', u = {}, by = b.who(), pw = to === 'نقداً' ? 'cash' : to; if(fr === to) throw bad('الطريقة تبدّلت قبل'); L = Object.assign({}, L, { id:L0.id, cid:L0.cid });
            var PS = P1(L).filter(function(p){ return !p.cancelled; }); u[lp + '/how'] = to; u[lp + '/chq'] = to === 'شيك' ? c : null; u[lp + '/howLog/' + id] = { from:fr, to:to, by:by, t:n, w:'طريقة غالطة' }; u[lp + '/cxL'] = null;
            return lim(Promise.all(PS.map(function(p){
                if(p.t === 'meals' && p.mp){ u[P + 'mealPays/' + L.cid + '/' + p.mp + '/how'] = to; return null; } if(p.t === 'extra' && p.mk){ u[P + 'extras/' + L.cid + '/' + p.mk + '/' + p.id + '/paidWith'] = pw; return null; } if(p.t === 'sat'){ Object.keys(p.sat || {}).forEach(function(i){ var z = p.sat[i]; if(z.whole) u[P + 'extras/' + L.cid + '/' + z.mk + '/' + z.id + '/paidWith'] = pw; }); return null; }
                if(p.t === 'month' || p.t === 'adv'){ var hp = P + 'payments/' + L.cid + '/' + p.mk + '/history'; return get(hp).then(function(H){ Object.keys(H || {}).forEach(function(i){ if(H[i] && H[i].payId === L.id) u[hp + '/' + i + '/how'] = to; }); }); } return null; })), 12000).then(function(){
                u[P + 'payCx/' + id] = { cid:String(L.cid), pid:L.id, no:L.recNo || '', nm:L.name || '', k:'how', a:eff(L), w:'طريقة غالطة', by:by, uid:b.uid(), ts:n, how:fr, to:to }; if(L.fam) u[P + 'parentNotifs/' + L.fam + '/_rcp/' + L.id + '/how'] = to + (to === 'شيك' && c ? ' رقم ' + c : '');
                sent = 1; mine(); return lim(db.ref().update(u), 15000); });
        }).then(function(){ LK = 0; W1 = null; window.bbX(); if(window.rcpForget) window.rcpForget(L0.id); b.toast('تبدّلت الطريقة: ' + to); load(); }, function(e){ LK = 0; if(got && !sent) unlock(L0); window.bbX(); b.toast(e && e.tx ? e.tx : sent ? 'السيرفر ما جاوبش. حدّث الصفحة وشوف الوصل' : 'ما تبدّل شي. عاود', 1); if(sent) setTimeout(load, 4000); });
    }

    window.SJL = { kx:function(no){ window.bbX(); b.shut(); window.cxOpen({ why:'other', note:'ترجيع وصل ' + no + '، محسوب ديجا' }); }, open:open, re:load, f:function(k, v){ F[k] = v; F.n = 50; if(k === 'r') F.d = b.today(); b.draw(); }, mv:mv, q:function(v){ F.q = v; F.n = 50; var e = E('sjL'); if(e) e.innerHTML = listH(); }, more:function(){ F.n += 50; b.draw(); }, clr:function(){ F.q = F.w = F.k = F.h = F.s = F.c = ''; b.draw(); }, cxs:cxs, op:op, pr:pr, acc:acc, go:function(n){ b.shut(); if(window[n]) window[n](); },
        fix:fix, s:function(k, v){ if(!S) return; if(k === 'k' && S.k !== v){ S.k = v; S.w = ''; var e = E('sjW'); if(e) e.value = ''; } else { S[k] = v; var e2 = E('sjW'); if(e2) e2.value = v; } fixD(); }, ix:function(i, v){ var x = S.ix.indexOf(i); if(v && x === -1) S.ix.push(i); if(!v && x !== -1) S.ix.splice(x, 1); fixD(); }, fgo:fgo, ag:ag, aq:aq, how:how, ht:function(x){ W1.to = x; howD(); }, hgo:hgo,
        /* من صفحة القبض: وصل بالرقم متاعو */
        fixId:function(id){ if(find(id)) return fix(id); load().then(function(){ if(find(id)) fix(id); else b.toast('القبضة مازالت تدخل في الحساب. عاود بعد دقيقة', 1); }); }, opId:function(id){ if(find(id)) return op(id); load().then(function(){ op(id); }); }, list:function(){ return A; } };
})();
