/* 💰 القبض (30/12): الأنيسة تقبض بإسمها، الفلوس تقعد في عهدتها حتّى الإدارة تستلمها.
   tah/_qabd/{id}  = { no, uid, by, cid, nm, cls, ts, dl, how:'c', amt, meal|snack|sat|sup|oth, pt, due, L:{سطر:مبلغ}, tx:[[عنوان,مبلغ,تفصيل]], ap:{دخلت في الحساب}, ho:التسليم }  ← المبالغ بالمليم، تتكتب مرّة وحدة وما تتبدّلش (القواعد)
   tah/_qabdP = آخر رقم وصل • _qabdH/{uid}/v = العهدة • _qabdK/{طفل} = قبضات مازالت ما دخلتش في الحساب • _qabdT = التسليمات • _qabdX = طلبات التصحيح • _qabdL = شكون بدّل الصلاحيات • _qabdD = وجبات قديمة موش خالصة
   anissas/{uid}/qb = الصلاحيات { on, meal, snack, sat, sup, oth, multi, part, re, cap, gst } • gst = الطفل الضيف (occ/dhayf.js)، يتخلّص من نفس الشاشة */
(function(){
    'use strict';
    if(window.QBU || !window._bb) return;
    var b = window._bb, P = 'GestionPetitAnge/', T = P + 'tah/', E = b.E, esc = b.esc, q = b.q, row = b.row, K = b.K, B = b.B, SV = firebase.database.ServerValue;
    var CAT = [['meal','الفطور','soup',''],['snack','اللمجة','apple','o'],['sat','السبت','calendar-days',''],['sup','المستلزمات','bookmark','g'],['oth','معاليم أخرى','plus','n']], CN = {}, CI = {}, CC = {};
    CAT.forEach(function(c){ CN[c[0]] = c[1]; CI[c[0]] = c[2]; CC[c[0]] = c[3]; });
    var MK = { breakfast:'فطور', morning:'لمجة الصباح', evening:'لمجة العشية' }, MN = ['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'], DN = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
    function mm(x){ return Math.round(b.num(x) * 1000); }
    function dn(m){ return b.f1((+m || 0) / 1000); }
    function r3(x){ return Math.round(x * 1000) / 1000; }
    function M(m){ return '<b class="qm">' + dn(m) + ' <i>د.ت</i></b>'; }
    function now(){ return window.paLink ? window.paLink.now() : Date.now(); }
    function addD(i, n){ var d = new Date(i + 'T12:00:00'); d.setDate(d.getDate() + n); return b.iso(d); }
    function dm(i){ return (+i.slice(8)) + ' ' + MN[+i.slice(5, 7) - 1]; }
    function dl(i){ var d = new Date(i + 'T12:00:00'); return DN[d.getDay()] + ' ' + d.getDate() + ' ' + MN[d.getMonth()]; }
    function rn(o){ return 'ق-' + ('000' + o.no).slice(-Math.max(4, String(o.no).length)); }
    function at(t){ var i = b.iso(new Date(t)); return (i === b.today() ? '' : dm(i) + ' ') + b.HM(t); }
    /* النوافذ القدم (الخلاص، الصلاحيات) يتحلّو تحت الصفحة هذي: نخرجو منها قبل */
    function leave(){ var p = E('bbP'); if(p) p.remove(); }
    function pl(n, a, d, m){ return n === 1 ? a : n === 2 ? 'زوز ' + m : n + ' ' + (n < 11 ? m : d); }   /* قبضة وحدة، زوز قبضات، 5 قبضات، 12 قبضة */
    function admin(){ return !!window._isAdmin; }
    function gst(c){ return /^dhf_/.test(String(c)); }
    function KD(c){ return b.kid(c) || (gst(c) ? (window.DHF && window.DHF.kid(c)) || { id:String(c), name:'طفل ضيف', guest:1, familyId:'', life:{ cls:'طفل ضيف' } } : null); }
    function vals(o){ return Object.keys(o || {}).map(function(k){ return Object.assign({ id:k }, o[k]); }); }
    function sum(a, f){ return a.reduce(function(x, y){ return x + f(y); }, 0); }
    function css(){
        b.css(); if(E('qbCss')) return; var s = document.createElement('style'); s.id = 'qbCss';
        s.textContent = '.bbx .qm{display:inline-block!important;flex:none;font-size:18px!important;white-space:nowrap}.bbx .qm i{font-style:normal;font-size:12.5px;font-weight:500;color:var(--m)}.bbx .r .qm{margin-right:auto}.bbx .qc{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:9px;box-shadow:inset 0 0 0 2px var(--l);color:#fff}.bbx .on>.qc{background:var(--a);box-shadow:none}.bbx .r.dis{opacity:.5}'
            + '.bbx .qh{margin-bottom:11px;padding:15px 18px;border-radius:22px;background:var(--a);color:#fff}.bbx .qh small{display:block;font-size:14.5px}.bbx .qh b{display:block;font-size:37px;font-weight:700;line-height:1.2}.bbx .qh i{font-style:normal;font-size:16px;font-weight:500}'
            + '.bbx .ql{display:flex;align-items:center;gap:10px;min-height:42px;font-size:16px}.bbx .ql span{flex:1}.bbx .ql.tt{color:var(--a);font-weight:700}body .bbx .ql input{flex:none;width:118px;margin:0;text-align:center;font-weight:700;font-size:19px}'
            + 'body .bbx button.tg{flex:none;width:54px;height:32px;min-height:32px;padding:0;border-radius:16px;background:#cfd2df;position:relative}body .bbx button.tg:after{content:"";position:absolute;right:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .15s}body .bbx button.tg.on{background:#0f7d5c}body .bbx button.tg.on:after{transform:translateX(-22px)}'
            + '.bbx .qo{display:grid;place-items:center;width:84px;height:84px;margin:16px auto 8px;border-radius:50%;background:#d3f1e4;color:#0f7d5c}.bbx .qt{margin:0 0 14px;text-align:center}.bbx .qt b{display:block;font-size:26px;font-weight:700}.bbx .qt span{color:var(--m)}body .bbx button[disabled]{opacity:.45;cursor:default}.bbx .c>button{margin:0 0 11px}';
        document.head.appendChild(s);
    }

    /* ══════════ الأنيسة ══════════ */
    var ME = null, HV = 0, HIS = {}, FX = {}, MO = {}, OLD = {}, MOK = '', KR = [], V = { cid:'', sel:{}, amt:'', ex:null, k:null, d:null, old:{} }, S = null, HB = '', OKR = 0;   /* OKR: 1 = القواعد الجديدة موجودين */
    function bindMe(){
        var u = b.uid(); if(!u || HB === u) return; HB = u;
        db.ref(P + 'anissas/' + u).on('value', function(s){ var v = s.val() || {}; ME = { uid:u, name:v.name || '', qb:v.qb || {} }; if(ME.qb.on === true) his(u); b.draw(); }, function(){ HB = ''; });
        db.ref(T + '_qabdH/' + u).on('value', function(s){ HV = +((s.val() || {}).v) || 0; b.draw(); }, function(){});
        /* القواعد القديمة تخلّي أيّ واحد يقرا الكلّ: وقتها ما نقبضوش */
        db.ref(T + '_qabdL').once('value').then(function(){ OKR = -1; b.draw(); }, function(){ OKR = 1; b.draw(); });
    }
    /* قبضاتي: القواعد تسمح كان بالصلاحية، نربطوها كي تتعطى (ونعاودو كان تنحّات ورجعت) */
    var HR = 0;
    function his(u){ if(HR) return; HR = 1; db.ref(T + '_qabd').orderByChild('uid').equalTo(u).limitToLast(80).on('value', function(s){ HIS = s.val() || {}; b.draw(); }, function(){ HR = 0; }); }
    function cats(){ return ME ? CAT.filter(function(c){ return ME.qb[c[0]] === true; }).map(function(c){ return c[0]; }) : []; }
    function can(k){ return !!(ME && ME.qb[k] === true); }
    function mine(){ return vals(HIS).sort(function(x, y){ return y.ts - x.ts; }); }
    function bad(){ return !ME ? 'لحظة…' : OKR === -1 ? 'القبض يستنّى قواعد Firebase الجديدة. كلّم الإدارة.' : ME.qb.on !== true || !cats().length ? 'الإدارة ما عطاتكش صلاحية القبض.' : ''; }
    function opRow(o, js){ var c = CAT.filter(function(z){ return o[z[0]]; }), k = c.length ? c[0] : CAT[4]; return row(k[2], k[3], esc(o.nm), esc(c.map(function(z){ return z[1]; }).join('، ')) + '، ' + (admin() ? esc(b.first(o.by)) + ' ' : '') + at(o.ts), o.cx ? K('تصلّحت', 'n') : M(o.amt), js + '(' + q(o.id) + ')'); }
    function pHome(){
        css(); var x = bad(), L = mine(), h = '';
        if(x) return { t:'القبض', s:ME ? esc(ME.name) : '', h:(HV ? '<div class="qh"><small>مازال في عهدتي</small><b>' + dn(HV) + ' <i>د.ت</i></b><small>سلّمهم للإدارة</small></div>' : '') + b.empty(x) };
        var cap = b.num(ME.qb.cap) * 1000, full = cap && HV >= cap;
        h += '<div class="qh"><small>في عهدتي توّا</small><b>' + dn(HV) + ' <i>د.ت</i></b>' + (cap ? '<small>السقف ' + dn(cap) + ' د.ت' + (full ? '. سلّم الفلوس للإدارة باش تعاود تقبض' : '') + '</small>' : '') + '</div>';
        h += '<div class="one">' + B('قبضة جديدة', 'QBU.pick()', '', 'plus').replace('<button', '<button' + (full ? ' disabled' : '')) + (can('gst') ? B('سجّل طفل ضيف للسبت', 'dhfOpen()', 'l', 'calendar-days') : '') + '</div>';
        var A = L.filter(function(o){ return !o.ho; }), Z = L.filter(function(o){ return o.ho; });
        if(A.length) h += '<h4>عندي (' + A.length + ')</h4><div class="c">' + A.map(function(o){ return opRow(o, 'QBU.op'); }).join('') + '</div>';
        if(Z.length) h += '<h4>تسلّمت للإدارة</h4><div class="c">' + Z.slice(0, 15).map(function(o){ return opRow(o, 'QBU.op'); }).join('') + '</div>';
        if(!L.length) h += b.empty('مازلت ما قبضت شي.');
        return { t:'القبض', s:esc(ME.name), h:h };
    }
    function open(){ if(admin()) return aOpen(); bindMe(); b.page(pHome); }

    /* ── اختيار الطفل ── */
    var Q = '', TY = 'k';
    function kidsH(){
        if(TY === 'g'){ var gl = (window.DHF ? window.DHF.list() : []).filter(function(g){ return window.DHF.acc(g).due > 0 && (!Q.trim() || g.nm.indexOf(Q.trim()) !== -1); }); return gl.length ? '<div class="c">' + gl.map(function(g){ return row('user-round', 'p', esc(g.nm), 'السبت ' + dm(g.d) + '، ' + window.DHF.sub(g), M(mm(window.DHF.acc(g).due)), 'QBU.kid(' + q(g.id) + ')'); }).join('') + '</div>' : b.empty(window.DHF ? 'ما فمّا حتّى ضيف عليه فلوس.' : 'لحظة…'); }
        var z = Q.trim(), L = b.STU().filter(function(s){ return s && !s.archived && (!z || String(s.name || '').indexOf(z) !== -1); }), my = (b.me().classes || []); my = Array.isArray(my) ? my : Object.keys(my).map(function(k){ return my[k]; });
        L.sort(function(x, y){ var a = my.indexOf((x.life || {}).cls) !== -1 ? 0 : 1, c = my.indexOf((y.life || {}).cls) !== -1 ? 0 : 1; return a - c || String(x.name).localeCompare(String(y.name), 'ar'); });
        return L.length ? '<div class="c">' + L.slice(0, 40).map(function(s){ return row('baby', '', esc(s.name), esc(b.nick((s.life || {}).cls)), b.svg('chevron-left', 20), 'QBU.kid(' + q(s.id) + ')'); }).join('') + '</div>' + (L.length > 40 ? '<div class="sub">اكتب الإسم باش تلقاه أسرع.</div>' : '') : b.empty('ما لقيناش الإسم هذا.');
    }
    function pPick(){ return { t:'شكون يخلّص؟', s:TY === 'g' ? 'طفل ضيف' : 'طفل مرسّم', h:(can('gst') ? '<div class="tb">' + [['k','طفل مرسّم'],['g','طفل ضيف']].map(function(z){ return '<button type="button" class="' + (TY === z[0] ? 'on' : '') + '" onclick="QBU.ty(\'' + z[0] + '\')">' + z[1] + '</button>'; }).join('') + '</div>' : '') + '<input id="qbQ" type="search" placeholder="اكتب إسم الطفل" autocomplete="off" value="' + esc(Q) + '" oninput="QBU.q(this.value)"><div id="qbL">' + kidsH() + '</div>' }; }
    function pick(){ if(bad()) return; Q = ''; TY = 'k'; loadMeals(); b.page(pPick, function(){ b.page(pHome); return false; }); }

    /* ── حساب الطفل: مباشرة من السيرفر ── */
    function loadMeals(){
        var k = addD(b.today(), -10); if(MOK === k) return; MOK = k;
        db.ref(P + 'mealOrders').orderByKey().startAt(k).endAt(addD(b.today(), 9)).on('value', function(s){ MO = s.val() || {}; b.draw(); }, function(){ MOK = ''; });
    }
    function off(){ KR.forEach(function(r){ r.off(); }); KR = []; }
    function on(p, f){ var r = db.ref(p); KR.push(r); r.on('value', function(s){ f(s.val()); b.draw(); }, function(){ f(null); b.draw(); }); }
    function kidGo(cid){
        /* الإدارة تخلّص الضيف من نفس الشاشة: بلا عهدة، تدخل للكاسة طول */
        if(admin()){ if(!gst(cid)) return; ME = { uid:b.uid(), name:b.who(), qb:{ on:true, meal:true, snack:true, sat:true, sup:true, oth:true, multi:true, part:true, gst:true } }; HV = 0; loadMeals(); if(window.rcpPick) window.rcpPick.reset(); }
        else if(bad()) return b.toast(bad(), 1); else if(gst(cid) && !can('gst')) return b.toast('الطفل الضيف: الإدارة ما عطاتكش الصلاحية', 1); else loadMeals();
        off(); V = { cid:String(cid), sel:{}, amt:'', ex:null, k:null, d:null, old:{}, t:0 }; var me = V;
        on(P + 'extras/' + cid, function(v){ me.ex = v || {}; }); on(T + '_qabdK/' + cid, function(v){ me.k = v || {}; });
        on(T + '_qabdD/' + cid, function(v){
            me.d = v || {};   /* وجبات أقدم من 10 أيّام: القائمة من الإدارة، والسوم من السيرفر في وقتو */
            Object.keys(me.d).forEach(function(x){ var z = x.split('|'); if(z[0] !== 'm' || z[1] >= MOK || me.old[z[1]]) return; me.old[z[1]] = {}; on(P + 'mealOrders/' + z[1] + '/' + cid, function(o){ me.old[z[1]] = o || {}; }); });
        });
        b.page(pPay, function(){ off(); if(gst(cid)){ if(window.dhfOpen) window.dhfOpen(); return false; } b.page(pPick, function(){ b.page(pHome); return false; }); return false; });
    }
    function pend(key){ var p = (V.k || {}).p || {}, t = 0; Object.keys(p).forEach(function(i){ t += +((p[i] || {})[key]) || 0; }); return t; }
    /* مجموعات: الفطور كلّو، اللمجة كلّها، وكلّ سبت/قطعة وحدها */
    function groups(){
        var G = [], ok = cats(), c = V.cid, by = { meal:[], snack:[] }, D = {};
        Object.keys(MO).forEach(function(i){ D[i] = MO[i] && MO[i][c]; }); Object.keys(V.old).forEach(function(i){ if(i < MOK) D[i] = V.old[i]; });
        Object.keys(D).sort().forEach(function(i){ ['breakfast','morning','evening'].forEach(function(k){
            var o = (D[i] || {})[k]; if(!o || typeof o !== 'object' || o.status !== 'confirmed' || o.settled) return; var id = 'm|' + i + '|' + k, d = mm(o.price) - pend(id); if(d > 0) by[k === 'breakfast' ? 'meal' : 'snack'].push({ id:id, d:d, i:i, k:k });
        }); });
        ['meal','snack'].forEach(function(k){ var L = by[k]; if(!L.length) return; G.push({ key:k, cat:k, t:CN[k], s:(k === 'meal' ? pl(L.length, 'وجبة وحدة', 'وجبة', 'وجبات') : pl(L.length, 'لمجة وحدة', 'لمجة', 'لمجات')) + '، ' + (L.length > 1 ? 'من ' + dm(L[0].i) + ' لـ ' + dm(L[L.length - 1].i) : dl(L[0].i)), due:sum(L, function(x){ return x.d; }), L:L }); });
        var X = [], ex = V.ex || {};
        Object.keys(ex).forEach(function(m){ Object.keys(ex[m] || {}).forEach(function(id){
            var x = ex[m][id], ty = String((x || {}).type || ''); if(!x || typeof x !== 'object' || x.paid || x.cancelled || ty.indexOf('meal') !== -1) return;
            if(ty === 'rereg' || ty === 'oldreg' || /^rr_/.test(id)) return;   /* الترسيم عند الإدارة برك */
            var i = String(x.date || (ty === 'saturday' ? id.replace(/^sat_/, '') : '') || m + '-01').slice(0, 10), cat = ty === 'saturday' ? 'sat' : ty === 'supply' ? 'sup' : 'oth';
            if(cat !== 'sat' && i > b.today() && ty !== 'transport' && x.payMode !== 'monthly' && !x.addToMonthly) return;
            var key = 'x|' + m + '|' + id, d = mm(x.amount) - pend(key); if(!(d > 0)) return;
            var lb = String((cat === 'sup' ? String(x.label || '').split(' — ')[0] : x.label) || (cat === 'sat' ? 'حضور السبت' : 'إضافة')).replace(/[^\u0600-\u06FFA-Za-z0-9 ()،.\-\/]/g, '').replace(/\s+/g, ' ').trim();
            X.push({ key:key, cat:cat, t:cat === 'sat' ? 'السبت ' + dm(i) : lb, s:cat === 'sat' ? (i > b.today() ? 'قبل وقتو' : 'حضور السبت') : dm(i), due:d, one:!!x.seat, L:[{ id:key, d:d, i:i }] });
        }); });
        X.sort(function(x, y){ return CAT.map(function(z){ return z[0]; }).indexOf(x.cat) - CAT.map(function(z){ return z[0]; }).indexOf(y.cat) || (x.L[0].i < y.L[0].i ? -1 : 1); });
        return G.concat(X).map(function(g){ g.ok = ok.indexOf(g.cat) !== -1; return g; });
    }
    function chosen(){ return groups().filter(function(g){ return g.ok && V.sel[g.key]; }); }
    /* نوزّعو المبلغ على الأقدم في الأوّل */
    function split(m){
        var left = m, R = { L:{}, c:{}, tx:[], due:0, amt:m, pt:false, err:'' };
        chosen().forEach(function(g){
            R.due += g.due; if(left <= 0) return; if(g.one && left < g.due){ R.err = '«' + g.t + '» يتخلّص كامل برك'; return; }
            var t = 0, n = 0, z = []; g.L.forEach(function(x){ if(left <= 0) return; var k = Math.min(x.d, left); R.L[x.id] = k; left -= k; t += k; n++; if(x.k) z.push(x); });
            if(t){ R.c[g.cat] = (R.c[g.cat] || 0) + t; R.tx.push([z.length ? g.t + ' × ' + n : g.cat === 'sat' ? 'حضور ' + g.t : g.t, t, z.length ? z.map(function(x){ return (g.cat === 'snack' ? (x.k === 'morning' ? 'ص ' : 'ع ') : '') + x.i.slice(8) + '/' + x.i.slice(5, 7); }).join(' ') : t < g.due ? 'دفعة، الباقي ' + dn(g.due - t) : '']); }
        });
        R.pt = m < R.due; if(m > R.due) R.err = 'المبلغ أكثر من المطلوب'; else if(!R.err && left > 0) R.err = 'المبلغ ما يتقسمش على اللي اخترتو'; return R;
    }
    function amtNow(){ var t = sum(chosen(), function(g){ return g.due; }); return V.amt === '' ? t : mm(V.amt); }
    function pPay(){
        css(); var s = KD(V.cid) || {}, G = V.ex && V.k && V.d ? groups() : null, h = '<div class="c">' + row('baby', '', esc(s.name || ''), esc(b.nick((s.life || {}).cls)), '') + '</div>';
        if(!G) return { t:'القبض', s:esc(ME.name), h:h + b.empty('نجيبو في الحساب…') };
        var A = G.filter(function(g){ return g.ok; });
        if(!A.length) return { t:'القبض', s:esc(ME.name), h:h + b.empty('ما عليه حتّى حاجة من المعاليم اللي تنجّم تقبضها.') };
        h += '<h4>شنوّة يخلّص؟</h4><div class="c">' + A.map(function(g){ var o = !!V.sel[g.key]; return '<div class="r' + (o ? ' on' : '') + '" role="checkbox" aria-checked="' + o + '" tabindex="0" onclick="QBU.tog(' + q(g.key) + ')"><span class="qc">' + (o ? b.svg('check', 18) : '') + '</span><div><b>' + esc(g.t) + '</b><small>' + esc(g.s) + '</small></div>' + M(g.due) + '</div>'; }).join('') + '</div>';
        var C = chosen(), due = sum(C, function(g){ return g.due; });
        if(C.length) h += '<div class="c" style="padding:9px 15px"><div class="ql"><span>المجموع المختار</span>' + M(due) + '</div><label class="ql"><span>عطاك الوليّ</span><input id="qbA" inputmode="decimal" autocomplete="off" value="' + esc(V.amt === '' ? dn(due) : V.amt) + '" oninput="QBU.amt(this.value)"' + (can('part') ? '' : ' readonly') + '></label><div class="ql tt"><span>يقعد عليه</span><b id="qbR">' + restT(due) + '</b></div></div><div class="sub" id="qbE">' + errT() + '</div>';
        return { t:'القبض', s:esc(ME.name), h:h, f:C.length ? B('راجع القبضة', 'QBU.review()', '', 'check') : '' };
    }
    function restT(due){ var m = amtNow(); return m > due ? 'أكثر من المطلوب' : dn(due - m) + ' د.ت'; }
    function errT(){ var m = amtNow(), cap = b.num(ME.qb.cap) * 1000; if(!(m > 0)) return 'اكتب المبلغ'; var R = split(m); return R.err || (cap && HV + m > cap ? 'هذي تفوت السقف متاعك (' + dn(cap) + ' د.ت). سلّم للإدارة قبل.' : !can('part') ? 'الدفعة الجزئية عند الإدارة برك.' : ''); }
    function tog(k){ var g = groups().filter(function(x){ return x.key === k; })[0]; if(!g) return; if(V.sel[k]) delete V.sel[k]; else { if(!can('multi')) chosen().forEach(function(x){ if(x.cat !== g.cat) delete V.sel[x.key]; }); V.sel[k] = 1; } V.amt = ''; b.draw(); }
    function review(){
        if(S && S.st !== 'ask') return drawS();
        var C = chosen(); if(!C.length) return; var m = amtNow(), R = split(m), e = !(m > 0) ? 'اكتب المبلغ' : R.err, cap = b.num(ME.qb.cap) * 1000; if(e) return b.toast(e, 1); if(cap && HV + m > cap) return b.toast('هذي تفوت السقف متاعك', 1); if(R.pt && !can('part')) return b.toast('الدفعة الجزئية عند الإدارة برك', 1);
        var a = document.activeElement; if(a && a.blur) a.blur();
        S = { R:R, cid:V.cid, kn:+(V.k || {}).n || 0, sig:JSON.stringify(R.L), st:'ask' }; drawS();
    }
    function drawS(){
        if(!S) return; var s = KD(S.cid) || {}, R = S.R, w = S.st;
        b.sheet('<h3>' + (w === 'ask' ? (admin() ? 'نسجّلو خلاص ' + dn(R.amt) + ' د.ت؟' : 'قبضت ' + dn(R.amt) + ' د.ت نقداً؟') : w === 'go' ? 'نسجّلو في السيرفر…' : 'نتثبّتو…') + '</h3><div class="sub">' + esc(s.name || '') + '. ' + (w === 'wait' ? 'الأنترنت تقطعت. ما تعاودش القبضة وما تخرجش: نتثبّتو كان تسجّلت ولّا لا.' : 'تتسجّل بإسمك: ' + esc(ME.name) + (admin() ? '.' : '. بعد التأكيد ما تتبدّلش.')) + '</div><div class="c" style="padding:7px 15px">'
            + R.tx.map(function(x){ return '<div class="ql"><span>' + esc(x[0]) + (x[2] ? '<small style="display:block;color:var(--m);font-size:13px">' + esc(x[2]) + '</small>' : '') + '</span>' + M(x[1]) + '</div>'; }).join('') + '<div class="ql tt"><span>يقعد عليه من هذا</span><b>' + dn(R.due - R.amt) + ' د.ت</b></div></div>' + (admin() && w === 'ask' && window.rcpPick ? '<div class="c" style="padding:11px 15px">' + window.rcpPick.html() + '</div>' : '')
            + '<div class="one">' + B(w === 'ask' ? 'نعم، سجّل' : 'لحظة…', 'QBU.go()', '', 'check').replace('<button', '<button' + (w === 'ask' ? '' : ' disabled')) + (w === 'ask' ? B('رجوع', 'bbX()', 'l') : '') + '</div>', w !== 'ask');
    }
    /* السيرفر برك يأكّد. dl: كان الأنترنت تقطعت ورجعت من بعد، القواعد ترفض القبضة القديمة وحدها */
    function lim(p, ms){ return new Promise(function(ok, ko){ var t = setTimeout(function(){ ko(new Error('net')); }, ms); p.then(function(v){ clearTimeout(t); ok(v); }, function(e){ clearTimeout(t); ko(e); }); }); }
    function get(p){ var r = db.ref(p); return (r.get ? r.get() : r.once('value')).then(function(s){ return s.val(); }); }
    function send(s, n){
        var u = ME.uid, id = s.id, R = s.R;
        return lim(Promise.all([get(T + '_qabdP/n'), get(T + '_qabdH/' + u), get(T + '_qabdK/' + s.cid)]), 8000).then(function(r){
            if((+(r[2] || {}).n || 0) !== s.kn){ var e = new Error('chg'); throw e; }
            var kd = KD(s.cid) || {}, no = (+r[0] || 0) + 1, up = {}, o = { no:no, uid:u, by:ME.name, cid:s.cid, nm:String(kd.name || '').slice(0, 85), cls:kd.guest ? 'طفل ضيف' : String((kd.life || {}).cls || '').slice(0, 60), ts:SV.TIMESTAMP, dl:Math.round(now()) + 25000, how:'c', amt:R.amt, due:R.due, L:R.L, tx:R.tx }; if(R.pt) o.pt = true; Object.keys(R.c).forEach(function(c){ o[c] = R.c[c]; });
            up['_qabd/' + id] = o; up._qabdP = { n:no, id:id }; up['_qabdH/' + u] = { v:(+(r[1] || {}).v || 0) + R.amt, id:id };
            up['_qabdK/' + s.cid + '/n'] = s.kn + 1; up['_qabdK/' + s.cid + '/id'] = id; up['_qabdK/' + s.cid + '/p/' + id] = R.L;
            s.o = Object.assign({}, o, { id:id, ts:now() }); s.sent = 1;
            return db.ref(P + 'tah').update(up);
        }).catch(function(e){ if(/permission/i.test(String((e && (e.code || e.message)) || '')) && n < 3){ s.sent = 0; return new Promise(function(k){ setTimeout(k, 250 + Math.random() * 500); }).then(function(){ return send(s, n + 1); }); } throw e; });
    }
    function go(){
        if(!S || S.st !== 'ask') return; if(!b.net()) return b.toast('ما فماش أنترنت. القبض ما يتسجّلش بلا أنترنت', 1);
        /* الحساب تبدّل والمراجعة محلولة؟ نعاودو نراجعو */
        var R2 = split(S.R.amt); if(JSON.stringify(R2.L) !== S.sig || (+(V.k || {}).n || 0) !== S.kn){ window.bbX(); S = null; b.draw(); return b.toast('الحساب تبدّل. راجع القبضة من جديد', 1); }
        if(admin()) return admGo();
        var s = S; s.st = 'go'; s.id = db.ref(T + '_qabd').push().key; drawS(); var t = setTimeout(function(){ if(S === s && s.st === 'go'){ s.st = 'wait'; drawS(); } }, 10000);
        send(s, 0).then(function(){
            clearTimeout(t); window.bbX(); S = null; off(); var o = s.o; HIS[o.id] = HIS[o.id] || o; V.done = o; V.pr = '';
            if(!gst(o.cid)) try{ b.pn(b.kid(o.cid) || { id:o.cid }, '💰 خلّصت ' + dn(o.amt) + ' د.ت', 'قبضتها ' + o.by + ' في الروضة، وصل ' + rn(o) + ': ' + o.tx.map(function(x){ return x[0]; }).join('، '), '💰', 'qb_' + o.id); }catch(e){}
            b.page(pDone, function(){ b.page(pHome); return false; });
        }, function(e){
            clearTimeout(t); window.bbX(); S = null; b.draw(); var m = String((e && (e.code || e.message)) || '');
            b.toast(m === 'chg' ? 'فمّا قبضة أخرى تسجّلت للطفل هذا توّا. راجع من جديد' : m === 'net' || /offline|network|disconnect/i.test(m) ? 'ما تسجّلتش: السيرفر ما جاوبش. عاود كي ترجع الأنترنت' : /permission/i.test(m) ? 'ما تسجّلتش: الصلاحية تبدّلت، ولّا فات الوقت. راجع وعاود' : 'ما تسجّلتش. عاود', 1);
        });
    }
    function prT(){ return V.pr === 'go' ? 'نطبعو…' : V.pr === 'done' ? 'تطبع الوصل' : V.pr === 'fail' ? 'الطابعة ما تجاوبش. عاود' : V.pr === 'late' ? 'كمبيوتر الكاسة موش محلول. عاود بعد' : 'اطبع الوصل'; }
    function pDone(){
        css(); var o = V.done; return { t:'تسجّلت', s:esc(ME.name), h:'<div class="qo">' + b.svg('check', 44) + '</div><div class="qt"><b>قبضت ' + dn(o.amt) + ' د.ت</b><span>' + esc(o.nm) + '، وصل ' + rn(o) + '، ' + b.HM(o.ts) + '</span></div><div class="c">' + row('user-round', '', 'مسجّلة بإسمك', gst(o.cid) ? 'طفل ضيف: اعطي الوصل للوليّ' : 'الوليّ وصلو إعلام') + row('wallet', 'o', 'في عهدتك ' + dn(HV) + ' د.ت', 'حتّى تسلّمها للإدارة') + '</div><div class="one">'
            + B(prT(), 'QBU.print(' + q(o.id) + ')', V.pr === 'done' ? 'gg' : '', 'printer').replace('<button', '<button' + (V.pr === 'go' || V.pr === 'done' ? ' disabled' : '')) + B('قبضة أخرى', 'QBU.pick()', 'l', 'plus') + B('رجوع للقبض', 'QBU.home()', 'l') + '</div>' };
    }
    /* ── الوصل: يترسم هوني ويتطبع من صفحة الجسر في كمبيوتر الكاسة ── */
    function receipt(o, dup){
        var rest = (+o.due || o.amt) - o.amt;
        return window.rcpKit.draw({ recNo:rn(o), date:b.iso(new Date(o.ts)), time:b.HM(o.ts), cid:o.cid, name:o.nm, cls:o.cls || '', amount:o.amt / 1000, how:'نقداً', by:o.by, parts:[] }, (o.tx || []).map(function(x){ return [x[0], dn(x[1]), x[2] ? [x[2]] : []]; }), { title:'وصل خلاص', sub:'REÇU DE PAIEMENT', byL:'استلمت المبلغ', byF:'Encaissé par', dup:dup, aft:rest > 0 ? 'كان عليه ' + dn(o.due) + '، يقعد ' + dn(rest) + ' د.ت' : '✓ اللي فوق خالص', foot:'Merci pour votre confiance' });
    }
    function print(id){
        var o = HIS[id] ? Object.assign({ id:id }, HIS[id]) : V.done; if(!o) return; var n = +(o.pn || (PN[id] || 0)), k = n ? id + '_' + (n + 1) : id;
        if(n && !can('re')) return b.toast('الوصل تطبع. نسخة ثانية تطلبها من الإدارة', 1); if(!b.net()) return b.toast('ما فماش أنترنت', 1);
        V.pr = 'go'; b.draw(); var r = db.ref(T + '_hik/pj/' + k), end = function(st, t){ clearTimeout(tm); r.child('st').off(); V.pr = st; if(st === 'done'){ PN[id] = n + 1; try{ localStorage.setItem('qbPN', JSON.stringify(PN)); }catch(e){} } b.draw(); if(t) b.toast(t, st !== 'done'); }, tm;
        receipt(o, !!n).then(function(cv){ return r.set({ op:id, uid:ME.uid, d:window.rcpKit.b64(cv), st:'new', ts:SV.TIMESTAMP }); }).then(function(){
            tm = setTimeout(function(){ end('late', 'كمبيوتر الكاسة ما جاوبش. القبضة مسجّلة، الوصل يتطبع من بعد'); }, 25000);
            r.child('st').on('value', function(s){ var v = s.val(); if(v === 'done') end('done', 'تطبع الوصل'); else if(v === 'fail') end('fail', 'الطابعة ما تجاوبش'); else if(v === 'late') end('late', 'كمبيوتر الكاسة موش محلول'); }, function(){});
        }).catch(function(e){ end(/permission/i.test(String(e && (e.code || e.message))) ? 'done' : 'fail', /permission/i.test(String(e && (e.code || e.message))) ? 'الوصل هذا تبعث للطابعة قبل' : 'ما تبعثش للطابعة. عاود'); });
    }
    var PN = {}; try{ PN = JSON.parse(localStorage.getItem('qbPN') || '{}') || {}; }catch(e){}
    function opS(id){
        var o = HIS[id]; if(!o) return; o = Object.assign({ id:id }, o); V.done = o; V.pr = '';
        var f = FX[id]; if(f === undefined){ FX[id] = null; db.ref(T + '_qabdX/' + id).once('value').then(function(s){ FX[id] = s.val(); if(FX[id] && E('bbS')) opS(id); }).catch(function(){}); }
        b.sheet('<h3>' + dn(o.amt) + ' د.ت، ' + esc(o.nm) + '</h3><div class="sub">وصل ' + rn(o) + '، ' + at(o.ts) + (o.ho ? '. تسلّمت للإدارة' : '. مازالت عندك') + '</div><div class="c" style="padding:7px 15px">' + (o.tx || []).map(function(x){ return '<div class="ql"><span>' + esc(x[0]) + '</span>' + M(x[1]) + '</div>'; }).join('') + '</div>'
            + (o.cx ? '<div class="w o">الإدارة صلّحتها: تنحّى ' + dn(o.cx.a) + ' د.ت. «' + esc(o.cx.w) + '»</div>' : '')
            + (f ? '<div class="w ' + (f.st ? 'g' : 'o') + '">' + (f.st ? 'الإدارة شافت طلب التصحيح متاعك.' : 'طلب التصحيح تبعث: «' + esc(f.why) + '»') + '</div>' : '') + '<div class="one">' + B(PN[id] ? 'نسخة ثانية' : 'اطبع الوصل', 'bbX();QBU.pr2(' + q(id) + ')', '', 'printer') + (f || o.cx ? '' : B('غلطت؟ اطلب تصحيح', 'QBU.fix(' + q(id) + ')', 'l', 'pencil')) + '</div>');
    }
    function fix(id){ b.sheet('<h3>شنوّة الغلطة؟</h3><div class="sub">القبضة تقعد كيما هي. الإدارة تشوف وتقرّر.</div><input id="qbW" maxlength="200" placeholder="مثلاً: عطاني 10 موش 20" autocomplete="off"><div class="one">' + B('ابعث للإدارة', 'QBU.fixGo(' + q(id) + ')', '', 'send') + '</div>'); }
    function fixGo(id){
        var w = String((E('qbW') || {}).value || '').trim(); if(w.length < 3) return b.toast('اكتب شنوّة الغلطة', 1); if(!b.net()) return b.toast('ما فماش أنترنت', 1); var o = HIS[id] || {};
        db.ref(T + '_qabdX/' + id).set({ uid:ME.uid, why:w, ts:SV.TIMESTAMP }).then(function(){ FX[id] = { why:w }; window.bbX(); b.toast('تبعث للإدارة'); db.ref(P + 'adminNotifs').push({ type:'qabd', title:'✏️ طلب تصحيح قبضة', body:ME.name + '، ' + (o.nm || '') + ' ' + dn(o.amt) + ' د.ت: ' + w, ts:Date.now(), seen:false }).catch(function(){}); }).catch(b.err);
    }

    /* ══════════ الإدارة ══════════ */
    var A = { on:0, ops:null, H:{}, X:{}, T:{}, an:null, L:{} }, PB = 0, DEV = 'd' + Math.random().toString(36).slice(2, 9);
    function aBind(){
        if(A.on || !admin()) return; A.on = 1; var z = Date.now() - 45 * 864e5, l = function(r, f){ r.on('value', function(s){ f(s.val() || {}); b.draw(); pmRe(); if(window.qabdCard) window.qabdCard(); }, function(){}); };
        l(db.ref(T + '_qabd').orderByChild('ts').startAt(z), function(v){ A.ops = v; post(); }); l(db.ref(T + '_qabdH'), function(v){ A.H = v; }); l(db.ref(T + '_qabdX'), function(v){ A.X = v; }); l(db.ref(T + '_qabdT').orderByChild('ts').startAt(z), function(v){ A.T = v; }); l(db.ref(P + 'anissas'), function(v){ A.an = v; }); l(db.ref(T + '_qabdL').limitToLast(60), function(v){ A.L = v; });
        setInterval(function(){ try{ post(); pub(); }catch(e){} }, 60000); setTimeout(pub, 25000);
    }
    function ops(){ return vals(A.ops).sort(function(x, y){ return y.ts - x.ts; }); }
    function left(o){ return o.ap && o.ap.left && !o.ap.lx ? +o.ap.left : 0; }
    function held(u){ return ops().filter(function(o){ return !o.ho && net(o) > 0 && (!u || o.uid === u); }); }
    function net(o){ return o.amt - (o.ap && o.ap.lx ? +o.ap.left || 0 : 0) - (+(o.cx || {}).a || 0); }   /* cx: صلّحتها الإدارة من السجلّ */
    function heldSum(u){ return sum(held(u), net); }

    /* ── القبضة تدخل في حساب الطفل: مرّة وحدة، بنفس الكتيبة متاع نافذة الخلاص ── */
    var PO = 0;
    function post(){
        if(PO || !A.ops || !admin() || !b.net()) return; var L = ops().filter(function(o){ return !o.ap || (o.ap.st === 'w' && now() - (+o.ap.t || 0) > 120000); }).reverse(); if(!L.length) return;
        PO = 1; var n = function(){ var o = L.shift(); if(!o){ PO = 0; return; } one(o).catch(function(e){ console.warn('qabd', o.id, e && (e.code || e.message)); }).then(n); }; n();
    }
    function one(o){
        var ref = db.ref(T + '_qabd/' + o.id + '/ap');
        return ref.transaction(function(v){ return v && (v.st !== 'w' || now() - (+v.t || 0) < 120000) ? undefined : { st:'w', t:Math.round(now()), d:DEV }; }, null, false).then(function(r){
            if(!r || !r.committed) return; return get(P + 'payLog/' + o.cid + '/' + o.id).then(function(old){
                if(old){ var u = {}; u[T + '_qabd/' + o.id + '/ap'] = { st:'done', t:Math.round(now()), pid:o.id }; u[T + '_qabdK/' + o.cid + '/p/' + o.id] = null; return db.ref().update(u); }
                var K0 = Object.keys(o.L || {}); return Promise.all(K0.map(function(k){ var z = k.split('|'); return get(z[0] === 'm' ? P + 'mealOrders/' + z[1] + '/' + o.cid + '/' + z[2] : P + 'extras/' + o.cid + '/' + z[1] + '/' + z.slice(2).join('|')); })).then(function(D){ return write(o, K0, D); });
            });
        });
    }
    function write(o, K0, D, ad){
        var u = {}, ts = o.ts, HW = ad ? ad.how : 'نقداً', PW = HW === 'نقداً' ? 'cash' : HW, no = ad ? ad.no : rn(o), day = b.iso(new Date(ts)), parts = [], al = [], st = [], rest = 0, by = o.by, IC = { breakfast:'☀️', morning:'🍎', evening:'🍪' };
        var cs = {}, tt = 0; K0.forEach(function(k, i){ var z = k.split('|'), x = D[i] || {}, c = z[0] === 'm' ? (z[2] === 'breakfast' ? 'meal' : 'snack') : x.type === 'saturday' ? 'sat' : x.type === 'supply' ? 'sup' : x.type === 'rereg' || x.type === 'oldreg' || /^rr_/.test(z[2]) ? 'bad' : 'oth'; cs[c] = (cs[c] || 0) + (+o.L[k] || 0); tt += +o.L[k] || 0; if(!(+o.L[k] > 0)) tt = NaN; });
        if(tt !== o.amt || CAT.some(function(c){ return (+o[c[0]] || 0) !== (cs[c[0]] || 0) && D.every(Boolean); })){ rest = o.amt; K0 = []; }   /* ما تطابقش: ما يدخل شي وحدو، الإدارة تقرّر */
        K0.forEach(function(k, i){
            var w = +o.L[k] || 0, x = D[i], z = k.split('|');
            if(z[0] === 'm'){
                if(!x || typeof x !== 'object' || x.status !== 'confirmed' || x.settled){ rest += w; return; } var due = mm(x.price), t = Math.min(due, w), p = P + 'mealOrders/' + z[1] + '/' + o.cid + '/' + z[2] + '/'; rest += w - t; if(!t) return;
                if(t === due){ u[p + 'settled'] = true; u[p + 'settledAt'] = ts; u[p + 'payId'] = o.id; } else { if(x.priceFull == null) u[p + 'priceFull'] = b.num(x.price); u[p + 'price'] = (due - t) / 1000; u[p + 'partPaid'] = r3(b.num(x.partPaid) + t / 1000); u[p + 'partAt'] = ts; }
                al.push({ iso:z[1], key:z[2], amt:t / 1000, whole:t === due }); return;
            }
            var mk = z[1], id = z.slice(2).join('|'), e = P + 'extras/' + o.cid + '/' + mk + '/' + id + '/'; if(!x || typeof x !== 'object' || x.paid || x.cancelled){ rest += w; return; }
            var d = mm(x.amount), g = Math.min(d, w), all = g === d; rest += w - g; if(!g) return;
            if(x.type === 'saturday'){
                u[e + 'pl/' + o.id] = { a:g / 1000, ts:ts, no:no };
                if(all){ u[e + 'paid'] = true; u[e + 'paidAt'] = ts; u[e + 'paidWith'] = PW; u[e + 'recNo'] = no; u[e + 'by'] = by; } else { if(x.priceFull == null) u[e + 'priceFull'] = b.num(x.amount); u[e + 'amount'] = (d - g) / 1000; u[e + 'partPaid'] = r3(b.num(x.partPaid) + g / 1000); u[e + 'partAt'] = ts; }
                st.push({ mk:mk, id:id, amt:g / 1000, whole:all, d:String(x.date || id.replace(/^sat_/, '')).slice(0, 10) }); return;
            }
            var sp = x.type === 'supply' && x.supply, lb = String(x.label || 'إضافة');
            if(all){ u[e + 'paid'] = true; u[e + 'paidAt'] = ts; u[e + 'paidWith'] = PW; u[e + 'recNo'] = no; u[e + 'by'] = by; parts.push({ t:'extra', mk:mk, id:id, amt:g / 1000, label:lb }); return; }
            /* دفعة: سطر خالص + الأصل يقعد «الباقي» (نفس نافذة الخلاص) */
            var base = lb.replace(/ — (الباقي|تسبقة|دفعة)$/, ''), nid = (sp ? 'sup_' + x.supply : id) + '_p' + o.id.replace(/[^A-Za-z0-9]/g, '') + i, rec = {}; Object.keys(x).forEach(function(f){ if(['paid','paidAt','paidWith','recNo','by','addToMonthly'].indexOf(f) === -1) rec[f] = x[f]; });
            rec.amount = g / 1000; rec.label = base + ' — دفعة'; rec.paid = true; rec.paidAt = ts; rec.paidWith = PW; rec.recNo = no; rec.by = by; rec.partOf = id; rec.createdAt = ts;
            u[e + 'amount'] = (d - g) / 1000; u[P + 'extras/' + o.cid + '/' + mk + '/' + nid] = rec; parts.push({ t:'extra', mk:mk, id:nid, amt:g / 1000, label:base + ' — دفعة (الباقي ' + dn(d - g) + ')' });
        });
        if(al.length){ var ta = r3(sum(al, function(x){ return x.amt; })); u[P + 'mealPays/' + o.cid + '/' + o.id] = { amount:ta, date:day, ts:ts, by:by, note:(ad ? 'طفل ضيف، وصل ' : 'قبضة ') + no, how:HW, recNo:no, payLog:o.id, alloc:al }; if(!ad) u[P + 'mealPays/' + o.cid + '/' + o.id].qb = o.id; parts.unshift({ t:'meals', amt:ta, mp:o.id, n:al.length, label:'🍽️ الوجبات (' + al.length + ')', det:al.map(function(x){ return IC[x.key] + ' ' + x.iso.slice(8) + '/' + x.iso.slice(5, 7); }).join(' ') }); }
        if(st.length) parts.push({ t:'sat', amt:r3(sum(st, function(x){ return x.amt; })), label:'🗓️ حضور السبت (' + st.length + ')', det:st.map(function(x){ return dm(x.d) + (x.whole ? '' : ' (جزء)'); }).join(' • '), sat:st.map(function(x){ return { mk:x.mk, id:x.id, amt:x.amt, whole:x.whole }; }) });
        var tot = r3(sum(parts, function(x){ return x.amt; })), kd = b.kid(o.cid) || { id:o.cid }, log = null;
        if(ad && rest) return Promise.reject(new Error('chg'));   /* حاجة تخلّصت توّا من بلاصة أخرى: ما نكتبو شي */
        if(tot > 0){ log = { id:o.id, recNo:no, cid:String(o.cid), name:o.nm, fam:gst(o.cid) ? '' : b.famOf(kd), date:day, time:b.HM(ts), ts:ts, amount:tot, how:HW, by:by, parts:parts }; if(gst(o.cid)){ log.guest = 1; log.cls = 'طفل ضيف'; } if(ad){ if(ad.chq) log.chq = ad.chq; } else { log.qb = o.id; log.qbu = o.uid; } u[P + 'payLog/' + o.cid + '/' + o.id] = log; }
        if(ad) return lim(db.ref().update(u), 12000).then(function(){ return log; });
        var ap = { st:'done', t:Math.round(now()), by:b.who() }; if(log) ap.pid = o.id; if(rest) ap.left = rest;
        u[T + '_qabd/' + o.id + '/ap'] = ap; u[T + '_qabdK/' + o.cid + '/p/' + o.id] = null;
        return db.ref().update(u).then(function(){ if(log && window.rcpAfter) window.rcpAfter(log, { n:0 }); if(rest) db.ref(P + 'adminNotifs').push({ type:'qabd', title:'⚠️ قبضة فيها زايد', body:o.by + '، ' + o.nm + ': ' + dn(rest) + ' د.ت تخلّصو من بلاصة أخرى قبل', ts:Date.now(), seen:false }).catch(function(){}); });
    }
    /* الإدارة تخلّص الضيف: نفس الكتيبة، بلا عهدة. الوصل يتطبع كيما كلّ خلاص */
    function admGo(){
        if(!window.rcpPick.ok()) return; var pk = window.rcpPick.get(), s = S, R = s.R, c = s.cid, id = db.ref(P + 'payLog/' + c).push().key, no = 'M-' + String(Date.now()).slice(-6), K0 = Object.keys(R.L); try{ no = getOrCreateSerial('pay_' + id, 'M') || no; }catch(e){}
        s.st = 'go'; drawS(); var o = { id:id, cid:c, nm:(KD(c) || {}).name || '', uid:b.uid(), by:b.who(), ts:Math.round(now()), amt:R.amt, L:R.L }; Object.keys(R.c).forEach(function(k){ o[k] = R.c[k]; });
        lim(Promise.all(K0.map(function(k){ var z = k.split('|'); return get(z[0] === 'm' ? P + 'mealOrders/' + z[1] + '/' + c + '/' + z[2] : P + 'extras/' + c + '/' + z[1] + '/' + z.slice(2).join('|')); })), 9000).then(function(D){ return write(o, K0, D, { how:pk.how, no:no, chq:pk.chq }); }).then(function(log){
            S = null; off(); window.rcpAfter(log, { n:pk.n }); if(window.dhfOpen) window.dhfOpen(); b.sheet('<h3>تسجّل ' + dn(o.amt) + ' د.ت</h3><div class="sub">' + esc(o.nm) + '، وصل ' + esc(no) + '، ' + esc(pk.how) + '</div>' + window.rcpSlot(log, pk.n) + '<div class="one">' + B('عاود اطبع الوصل', 'rcpPrint(' + q(c) + ',' + q(id) + ',1)', 'l', 'printer') + B('تمام', 'bbX()', '', 'check') + '</div>');
        }, function(e){ window.bbX(); S = null; b.draw(); var m = String((e && (e.code || e.message)) || ''); b.toast(m === 'chg' ? 'الحساب تبدّل توّا. راجع من جديد' : m === 'net' ? 'السيرفر ما جاوبش. شوف حساب الضيف قبل ما تعاود' : 'ما تسجّلش. عاود', 1); });
    }
    /* وجبات قديمة موش خالصة: قائمة صغيرة للفريق عوض ما يحمّل العام الكلّ */
    var D0 = null;
    function pub(){
        if(PB || !admin() || !A.an || !vals(A.an).some(function(a){ return a.qb && a.qb.on; }) || !b.net()) return; var mo = {}; try{ mo = mealOrders || {}; }catch(e){} if(!Object.keys(mo).length) return; PB = 1;
        (D0 ? Promise.resolve(D0) : get(T + '_qabdD').then(function(v){ return v || {}; })).then(function(old){
            var N = {}, u = {}, lm = addD(b.today(), -8); Object.keys(mo).forEach(function(i){ if(i >= lm) return; Object.keys(mo[i] || {}).forEach(function(c){ ['breakfast','morning','evening'].forEach(function(k){ var o = (mo[i][c] || {})[k]; if(o && typeof o === 'object' && o.status === 'confirmed' && !o.settled && mm(o.price) > 0){ (N[c] = N[c] || {})['m|' + i + '|' + k] = 1; } }); }); });
            var s = function(x){ return Object.keys(x || {}).sort().join(); }; Object.keys(old).concat(Object.keys(N)).forEach(function(c){ if(s(old[c]) !== s(N[c])) u[c] = N[c] || null; });
            D0 = N; if(Object.keys(u).length) return db.ref(T + '_qabdD').update(u);
        }).catch(function(){ D0 = null; }).then(function(){ PB = 0; });
    }

    /* ── «القبض توّا» ── */
    function stf(){ return vals(A.an).filter(function(a){ return a.name && a.role !== 'cleaner' && !a.disabled; }); }
    function asks(){ return Object.keys(A.X).filter(function(k){ return A.X[k] && !A.X[k].st && (A.ops || {})[k]; }); }
    function pNow(){
        css(); if(!A.ops || !A.an) return { t:'القبض', h:b.empty('لحظة…') }; var h = '', H = held(), by = {}, L = ops(), t0 = b.today();
        h += '<div class="qh"><small>عند الفريق، مازال ما دخلش للكاسة</small><b>' + dn(heldSum()) + ' <i>د.ت</i></b></div>';
        asks().forEach(function(k){ var o = A.ops[k]; h += '<div class="c">' + row('pencil', 'o', 'طلب تصحيح: ' + esc(b.first(o.by)), esc(o.nm) + ' ' + dn(o.amt) + ' د.ت. «' + esc(A.X[k].why) + '»', '', 'QBU.aop(' + q(k) + ')') + '</div>'; });
        L.filter(left).forEach(function(o){ h += '<div class="c">' + row('triangle-alert', 'x', 'زايد ' + dn(left(o)) + ' د.ت: ' + esc(o.nm), 'تخلّص من بلاصة أخرى قبل. قرّر', '', 'QBU.aop(' + q(o.id) + ')') + '</div>'; });
        H.forEach(function(o){ (by[o.uid] = by[o.uid] || []).push(o); });
        if(H.length) h += '<h4>شكون عندو شنوّة؟</h4><div class="c">' + Object.keys(by).map(function(u){ var l = by[u]; return row('user-round', '', esc(l[0].by), pl(l.length, 'قبضة وحدة', 'قبضة', 'قبضات') + '، آخرها ' + at(l[0].ts), M(sum(l, net))) + B('استلمت منها', 'QBU.take(' + q(u) + ')', 'l'); }).join('') + '</div>';
        var D = L.filter(function(o){ return b.iso(new Date(o.ts)) === t0; }), Z = L.filter(function(o){ return b.iso(new Date(o.ts)) !== t0; });
        if(D.length) h += '<h4>اليوم (' + D.length + '، ' + dn(sum(D, function(o){ return o.amt; })) + ' د.ت)</h4><div class="c">' + D.map(function(o){ return opRow(o, 'QBU.aop'); }).join('') + '</div>';
        if(Z.length) h += '<h4>قبل</h4><div class="c">' + Z.slice(0, 25).map(function(o){ return opRow(o, 'QBU.aop'); }).join('') + '</div>';
        if(!L.length) h += b.empty('ما فمّا حتّى قبضة مازال. عطي الصلاحية للي تحبّها تقبض.');
        var TT = vals(A.T).sort(function(x, y){ return y.ts - x.ts; }); if(TT.length) h += '<h4>التسليمات</h4><div class="c">' + TT.slice(0, 12).map(function(x){ return row('check-check', x.diff ? 'o' : 'g', esc(x.nm) + ' سلّمت ' + dn(x.got) + ' د.ت', at(x.ts) + '، استلمها ' + esc(x.by) + (x.diff ? '. ' + (x.diff < 0 ? 'ناقص ' : 'زايد ') + dn(Math.abs(x.diff)) : '') + (x.note ? '. ' + esc(x.note) : ''), ''); }).join('') + '</div>';
        var n = stf().filter(function(a){ return a.qb && a.qb.on; }).length; h += '<h4>الصلاحيات</h4><div class="c">' + row('key-round', '', 'شكون ينجّم يقبض', n ? pl(n, 'موظّفة وحدة عندها', 'موظّفة عندهم', 'موظّفات عندهم') + ' الصلاحية' : 'حتّى واحد توّا', b.svg('chevron-left', 20), 'QBU.perms()') + '</div>';
        h += '<div class="c">' + row('history', '', 'سجلّ القبض', 'لوّج، صلّح ولّا رجّع الفلوس', b.svg('chevron-left', 20), 'openLedger()') + '</div>';
        return { t:'القبض', s:dl(t0), h:h };
    }
    function aOpen(){ aBind(); b.page(pNow); }
    function aop(id){
        var o = A.ops[id]; if(!o) return; o = Object.assign({ id:id }, o); var x = A.X[id], lf = left(o);
        b.sheet('<h3>' + dn(o.amt) + ' د.ت، ' + esc(o.nm) + '</h3><div class="sub">قبضتها ' + esc(o.by) + '، ' + at(o.ts) + '، وصل ' + rn(o) + '. ' + (o.ho ? 'تسلّمت' : 'مازالت عندها') + (o.ap && o.ap.st === 'done' ? '، ودخلت في حساب الطفل' : '، ومازالت تدخل في الحساب') + '.</div><div class="c" style="padding:7px 15px">' + (o.tx || []).map(function(y){ return '<div class="ql"><span>' + esc(y[0]) + (y[2] ? '<small style="display:block;color:var(--m);font-size:13px">' + esc(y[2]) + '</small>' : '') + '</span>' + M(y[1]) + '</div>'; }).join('') + (o.due > o.amt ? '<div class="ql tt"><span>قعد عليه وقتها</span><b>' + dn(o.due - o.amt) + ' د.ت</b></div>' : '') + '</div>'
            + (x ? '<div class="w ' + (x.st ? 'g' : 'o') + '">طلب تصحيح: «' + esc(x.why) + '»' + (x.st ? '. شافها ' + esc(x.by2 || '') : '') + '</div>' : '')
            + (o.cx ? '<div class="w o">تصلّحت: تنحّى ' + dn(o.cx.a) + ' د.ت. «' + esc(o.cx.w) + '»، ' + esc(o.cx.by) + '</div>' : '')
            + (lf ? '<div class="w x">' + dn(lf) + ' د.ت زايدة: المعلوم تخلّص من بلاصة أخرى قبل ما تدخل القبضة.</div><div class="one">' + B('رجّعناها للوليّ', 'QBU.lx(' + q(id) + ',\'ret\')', '', 'undo-2') + B('نحسبوها في خلاص آخر', 'QBU.lx(' + q(id) + ',\'use\')', 'l', 'wallet') + '</div>' : '')
            + '<div class="one">' + (o.ap && o.ap.pid ? B('اطبع نسخة', 'bbX();QBU.aprint(' + q(id) + ')', 'l', 'printer') : '') + (o.ap && o.ap.pid && !lf && net(o) > 0 && window.sjNeed ? B('صلّح ولّا رجّع الفلوس', 'QBU.sj(' + q(o.ap.pid) + ')', x && !x.st ? '' : 'l', 'undo-2') : '') + (x && !x.st ? B('شفتها، حلّ حساب الطفل', 'QBU.seen(' + q(id) + ')', 'l', 'check') : '') + '</div>');
    }
    function lx(id, how){
        var o = A.ops[id], l = o && o.ap && !o.ap.lx ? +o.ap.left || 0 : 0; if(!l) return; window.bbX(); var u = {}; u['_qabd/' + id + '/ap/lx'] = how; u['_qabd/' + id + '/ap/lby'] = b.who(); if(!o.ho) u['_qabdH/' + o.uid + '/v'] = SV.increment(-l);
        db.ref(P + 'tah').update(u).then(function(){ b.toast(how === 'ret' ? 'تسجّل: رجعت للوليّ' : 'سجّلها في الخلاص توّا'); if(how === 'use' && window.upOpen){ leave(); window.upOpen(o.cid, { amt:l / 1000 }); } }).catch(b.err);
    }
    function seen(id){ var o = A.ops[id]; window.bbX(); db.ref(T + '_qabdX/' + id).update({ st:'seen', by2:b.who(), t2:SV.TIMESTAMP }).then(function(){ if(o && window.upOpen){ leave(); window.upOpen(o.cid); } }).catch(b.err); }

    /* ── استلمت منها: الفلوس تدخل للكاسة توّا ── */
    var TK = null;
    function take(u){
        var L = held(u); if(!L.length) return; TK = { u:u, ids:L.map(function(o){ return o.id; }), exp:sum(L, net), nm:L[0].by, L:L };
        if(L.some(left)) return b.toast('فمّا مبلغ زايد يستنّى قرارك في القائمة. قرّر فيه قبل', 1);
        b.sheet('<h3>استلمت من ' + esc(TK.nm) + '</h3><div class="sub">' + pl(L.length, 'قبضة وحدة', 'قبضة', 'قبضات') + '، لازم يكون عندها ' + dn(TK.exp) + ' د.ت. عدّهم واكتب اللي لقيتو.</div><div class="c" style="padding:9px 15px"><label class="ql"><span>قدّاش عدّيت؟</span><input id="qbC" inputmode="decimal" autocomplete="off" placeholder="0" oninput="QBU.cnt()"></label><div class="ql tt"><span>الفرق</span><b id="qbD">—</b></div></div><input id="qbN" maxlength="120" placeholder="ملاحظة (اختياري)" autocomplete="off"><div class="one">' + B('أكّد الاستلام', 'QBU.takeGo()', '', 'check') + B('رجوع', 'bbX()', 'l') + '</div>');
    }
    function cnt(){ var v = String((E('qbC') || {}).value || '').trim(), e = E('qbD'); if(!e) return; var d = mm(v) - TK.exp; e.textContent = v === '' ? '—' : d === 0 ? 'صحيح' : (d < 0 ? 'ناقص ' : 'زايد ') + dn(Math.abs(d)) + ' د.ت'; }
    function takeGo(){
        var v = String((E('qbC') || {}).value || '').trim(); if(!TK || TK.busy) return; if(v === '' || !(mm(v) >= 0) || !/^\d+([.,]\d+)?$/.test(v)) return b.toast('اكتب قدّاش عدّيت', 1); if(!b.net()) return b.toast('ما فماش أنترنت', 1);
        var g = mm(v), d = g - TK.exp, nt = String((E('qbN') || {}).value || '').trim(); if(d && !TK.sure){ TK.sure = 1; return b.toast((d < 0 ? 'ناقص ' : 'زايد ') + dn(Math.abs(d)) + ' د.ت. اضغط مرّة أخرى كان متأكّد', 1); }
        TK.busy = 1; var k = TK, id = db.ref(T + '_qabdT').push().key;
        /* مرّة وحدة: كان جهاز آخر استلمهم توّا، نوقفو */
        lim(Promise.all(k.ids.map(function(i){ return get(T + '_qabd/' + i + '/ho'); })), 9000).then(function(r){
            if(r.some(Boolean)) throw new Error('twice'); var u = {}; k.ids.forEach(function(i){ u[T + '_qabd/' + i + '/ho'] = id; });
            var rec = { uid:k.u, nm:k.nm, exp:k.exp, got:g, diff:d, n:k.ids.length, ts:SV.TIMESTAMP, by:b.who() }; if(nt) rec.note = nt; u[T + '_qabdT/' + id] = rec; u[T + '_qabdH/' + k.u + '/v'] = SV.increment(-k.exp);
            if(g > 0) u[P + 'cashDrawer/log/' + b.today() + '/qb_' + id] = { at:Math.round(now()), why:'deposit', amt:g / 1000, note:'استلام من ' + k.nm + ' (' + pl(k.ids.length, 'قبضة وحدة', 'قبضة', 'قبضات') + ')', by:b.who(), dev:'phone', qt:id };
            return db.ref().update(u);
        }).then(function(){ window.bbX(); TK = null; b.toast('دخلو للكاسة ' + dn(g) + ' د.ت'); }, function(e){ k.busy = 0; if(e && e.message === 'twice'){ window.bbX(); TK = null; return b.toast('تسلّمو من جهاز آخر قبل', 1); } b.err(e); });
    }

    /* ── الصلاحيات ── */
    var PU = '';
    function lastL(u){ var L = vals(A.L).filter(function(x){ return x.u === u; }).sort(function(x, y){ return y.ts - x.ts; })[0]; return L ? 'آخر تبديل: ' + esc(L.by) + '، ' + at(L.ts) : ''; }
    function pPerms(){ css(); return { t:'صلاحيات القبض', s:'نفس نافذة «صلاحيات» الفريق', h:'<div class="c">' + stf().map(function(a){ var q0 = a.qb || {}, c = CAT.filter(function(z){ return q0[z[0]]; }).map(function(z){ return z[1]; }); return row('user-round', q0.on ? 'g' : 'n', esc(a.name), q0.on ? esc(c.join('، ')) : 'ما تقبضش', b.svg('chevron-left', 20), 'QBU.perm(' + q(a.id) + ')'); }).join('') + '</div><div class="sub">فاتن تقبض من تطبيقة الإدارة بالكود متاعها كيما العادة.</div>' }; }
    function perms(){ b.page(pPerms, function(){ b.page(pNow); return false; }); }
    /* القسم «القبض» في نافذة صلاحيات الفريق (acPmW) */
    var EM = { meal:'🍽️', snack:'🍎', sat:'🗓️', sup:'👕', oth:'➕' };
    function pmSec(u){
        aBind(); PU = u; var e = E('acQb'); if(!e) return; if(!A.an){ setTimeout(function(){ pmSec(u); }, 300); return; }
        var a = A.an[u] || {}, z = a.qb || {}, on = CAT.some(function(c){ return z[c[0]]; }), hd = function(t){ return '<div style="margin:14px 2px 2px;font-size:15px;font-weight:900;">' + t + '</div>'; }, R = function(k, i, t, s){ return window.acPmRow('QBU.set(' + q(k) + ')', i, t, s, z[k]); };
        var h = hd('القبض نقداً') + CAT.map(function(c){ return R(c[0], EM[c[0]], c[0] === 'sat' ? 'تقبض خلاص السبت' : c[0] === 'oth' ? 'تقبض معاليم أخرى' : 'تقبض ' + c[1], c[0] === 'oth' ? 'نوادي، نقل وقتي، حفلات' : ''); }).join('')
            + R('gst', '👋', 'طفل ضيف للسبت', 'تسجّلو وتقبض السبت عليه. الماكلة يلزمها «تقبض الفطور»') + (on ? R('multi', '📋', 'برشا أنواع في قبضة وحدة', '') + R('part', '💵', 'دفعة جزئية', 'تقبل أقلّ من المطلوب') + R('re', '🖨️', 'تعاود تطبع وصل', 'عليه «نسخة ثانية»')
                + '<label style="display:flex;align-items:center;gap:10px;padding:11px 2px;border-bottom:1px solid #f0f0f0;"><span style="font-size:22px;">💰</span><div style="flex:1;min-width:0;"><b style="font-size:14.5px;">أكثر عهدة (د.ت)</b><div style="font-size:12px;color:#888;line-height:1.5;">كي توصلها، يلزمها تسلّم. فارغ = بلا سقف</div></div><input id="qbCap" inputmode="numeric" autocomplete="off" style="flex:none;width:80px;box-sizing:border-box;margin:0;padding:9px;border:2px solid #e0e0e0;border-radius:10px;text-align:center;font-family:Cairo;font-size:16px;font-weight:900;" value="' + esc(z.cap || '') + '" onchange="QBU.cap(this.value)"></label>' : '')
            + '<div style="margin:8px 2px 0;font-size:12px;color:#777;line-height:1.7;">المعلوم الشهري، الترسيم، الشيك والتحويل ديما عند الإدارة.' + (lastL(u) ? '<br>' + lastL(u) : '') + '</div>' + hd('صلاحيات أخرى');
        if(e._h !== h){ e._h = h; e.innerHTML = h; }
    }
    function pmRe(){ if(PU && E('acQb') && !(document.activeElement && document.activeElement.id === 'qbCap')) pmSec(PU); }
    function save(u, up, k, v){ var a = A.an[u] || {}, w = {}; Object.keys(up).forEach(function(x){ w[P + 'anissas/' + u + '/qb/' + x] = up[x]; }); w[T + '_qabdL/' + db.ref(T + '_qabdL').push().key] = { u:u, nm:a.name || '', k:k, v:v == null ? null : v, by:b.who(), ts:SV.TIMESTAMP }; return db.ref().update(w).then(pub).catch(b.err); }
    function setP(k){
        var a = A.an[PU]; if(!a) return; if(!b.net()) return b.toast('ما فماش أنترنت', 1); var z = Object.assign({}, a.qb), up = {}, first = !a.qb; z[k] = !z[k]; up[k] = z[k] || null; var on = CAT.some(function(c){ return z[c[0]]; }); up.on = on || null;
        if(k === 'gst' && z.gst){ if(!z.sat){ z.sat = true; up.sat = true; } up.on = true; } if(k === 'sat' && !z.sat && z.gst){ z.gst = false; up.gst = null; }
        if(first){ up.multi = true; up.part = true; up.cap = 50; } save(PU, up, k, z[k]);
    }
    function cap(v){ v = parseInt(String(v).replace(/\D/g, ''), 10); save(PU, { cap:v > 0 ? v : null }, 'cap', v > 0 ? v : null); }

    window.QBU = { sj:function(p){ window.bbX(); window.sjNeed(function(){ window.SJL.fixId(p); }); }, ty:function(v){ TY = v; Q = ''; if(v === 'g' && window.dhfNeed) window.dhfNeed(function(){ window.DHF.bind(); b.draw(); }); b.draw(); }, wait:function(c){ var L = admin() ? vals(A.ops) : vals(HIS); return sum(L.filter(function(o){ return o.cid === c && !(o.ap && o.ap.st === 'done'); }), function(o){ return o.amt; }) / 1000; }, open:open, home:function(){ b.page(pHome); }, pick:pick, q:function(v){ Q = v; var e = E('qbL'); if(e) e.innerHTML = kidsH(); }, kid:kidGo, tog:tog, amt:function(v){ V.amt = v.trim() === '' ? '0' : v; var due = sum(chosen(), function(g){ return g.due; }), r = E('qbR'), e = E('qbE'); if(r) r.textContent = restT(due); if(e) e.textContent = errT(); }, review:review, go:go, print:print, pr2:function(id){ V.done = Object.assign({ id:id }, HIS[id]); b.page(pDone, function(){ b.page(pHome); return false; }); print(id); }, op:opS, fix:fix, fixGo:fixGo,
        aop:aop, lx:lx, seen:seen, aprint:function(id){ var o = A.ops[id]; if(o && window.rcpPrint) window.rcpPrint(o.cid, id, 1); }, take:take, cnt:cnt, takeGo:takeGo, perms:perms, perm:function(u){ leave(); window.acPmW(u); }, pm:pmSec, set:setP, cap:cap, bind:function(){ if(admin()) aBind(); else bindMe(); }, held:function(){ return A.ops ? heldSum() : 0; }, info:function(){ return { h:heldSum(), n:held().length, x:asks().length + ops().filter(left).length }; } };
})();
