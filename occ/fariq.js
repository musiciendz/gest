/* 👥 الإدارة: أوقات الموظّفين ورزنامة السبت (26/12). نفس المعطيات القدم: workShifts، tah/_satRota، tah/_satRota2 + tah/_satHr */
(function(){
    'use strict';
    if(window.FQU || !window._bb || !window.FQ) return;
    var b = window._bb, F = window.FQ, P = 'GestionPetitAnge/', E = b.E, esc = b.esc, q = b.q, addD = F.addD, dow = F.dow;
    var DN = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'], MN = ['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    var RN = { sup:'مسؤولة', an:'أنيسة', as:'مساعدة', cl:'منظّفة', ck:'طبّاخة', x:'موظّف' }, ORD = { sup:0, an:1, as:2, cl:3, ck:4, x:5 };
    var D = { an:null, ct:null, sh:null, ro:null, r2:null, rev:null, pu:null }, bnd = '', V = { tab:'sat', m:'', d:'', x:{}, e:null, at:'' }, busy = 0;

    function css(){
        b.css(); if(E('fqCss')) return; var s = document.createElement('style'); s.id = 'fqCss';
        s.textContent = ''
            + '.bbx .cp{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:13px}body .bbx .cp button{width:auto;min-height:44px;padding:7px 15px;border-radius:14px;background:#fff;color:var(--t);font-size:15px}body .bbx button.tg{flex:none;width:54px;height:32px;min-height:32px;padding:0;border-radius:16px;background:#cfd2df;position:relative}body .bbx button.tg:after{content:"";position:absolute;right:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .15s}body .bbx button.tg.on{background:#0f7d5c}body .bbx button.tg.on:after{transform:translateX(-22px)}.bbx .lb{margin:4px 4px 6px;font-size:14.5px;color:var(--m)}'
            + '.bbx .mn{display:flex;align-items:center;gap:8px;margin:0 0 11px}.bbx .mn b{flex:1;text-align:center;font-size:18px;font-weight:700}'
            + '.bbx .sd{display:block;width:100%;box-sizing:border-box;margin:0 0 10px;padding:13px 15px;border-radius:22px;background:#fff;text-align:right;cursor:pointer}.bbx .sd:focus-visible{outline:3px solid var(--a);outline-offset:2px}.bbx .sd.now{box-shadow:inset 0 0 0 2px var(--a)}.bbx .sd.old{background:#fbfbfd}'
            + '.bbx .sd>p{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:17px;font-weight:700}.bbx .sd>p span:first-child{flex:1}.bbx .sg{margin:7px 0 0;font-size:14.5px;line-height:1.65}.bbx .sg>i{display:block;font-style:normal;color:var(--m);font-size:13.5px}'
            + '.bbx .pp{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start;gap:6px;margin-top:3px}.bbx .pp span{padding:4px 11px;border-radius:11px;font-weight:700;font-size:14.5px;line-height:1.5}.bbx .pp .cw{background:#d3f1e4;color:#0b6148}.bbx .pp .cr{background:#eceef4;color:#5c6078}.bbx .pp .co{background:#ffe6c9;color:#8a4604}.bbx .pp bdi{font-weight:500}'
            + '.bbx .al{display:flex;gap:9px;align-items:flex-start;margin:0 0 11px;padding:11px 14px;border-radius:17px;background:#ffe6c9;color:#7a3e04;font-size:14.5px;line-height:1.6}.bbx .al svg{flex:none;margin-top:2px}.bbx .al.bd{background:#fde0e5;color:#a3203d}.bbx .al.nt{background:var(--s);color:var(--t)}'
            + '.bbx .hd{padding:11px 0}.bbx .hd+.hd{border-top:1px solid var(--l)}.bbx .hd>p{display:flex;align-items:center;gap:10px;margin:0;min-height:36px;font-size:16px;font-weight:700}.bbx .hd>p span{flex:1}.bbx .hd>p small{font-weight:500;font-size:14px;color:var(--m)}'
            + '.bbx .tt{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:8px}.bbx .tt label{display:block;font-size:13.5px;color:var(--m)}body .bbx .tt input{display:block;margin:3px 0 0;min-width:0;direction:ltr;text-align:center;-webkit-appearance:none;appearance:none}.bbx .tt input.er{border-color:#c4304f!important}.bbx .hh{margin:5px 2px 0;font-size:13.5px;color:var(--m);line-height:1.5}.bbx .hh.er{color:#b3233f;font-weight:700}'
            + 'body .bbx button.lk{width:auto;min-height:44px;padding:4px 2px;background:none;color:var(--a);font-size:14.5px;justify-content:flex-start}'
            + '.bbx .sm{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 11px}body .bbx .sm button{min-height:48px;background:var(--b);color:var(--t);font-size:15px;padding:7px 8px}body .bbx .sm button.on{background:var(--a);color:#fff}'
            + 'body .bbx .cp.in button{background:var(--b)}body .bbx .cp.in button.on{background:var(--a);color:#fff}body .bbx .cp button.on{background:var(--a);color:#fff}.bbx .bbf .two{margin:0}';
        document.head.appendChild(s);
    }
    function rd(){ var a = document.activeElement; if(a && a.blur && a.closest && a.closest('.bbx')) a.blur(); css(); b.draw(); }
    function later(){ clearTimeout(later.t); later.t = setTimeout(function(){ if(E('bbP') && V.on) b.draw(); }, 120); }
    function bind(){
        var u = b.uid(); if(!u || bnd === u) return; bnd = u;
        [['an','anissas'],['ct','caterers'],['sh','workShifts'],['ro','tah/_satRota'],['r2','tah/_satRota2'],['rev','absReview'],['pu','punch/' + b.today()]].forEach(function(x){
            db.ref(P + x[1]).on('value', function(s){ D[x[0]] = s.val() || {}; later(); }, function(){ if(D[x[0]] === null) D[x[0]] = {}; later(); });
        });
        F.onHr = later;
    }
    function ready(){ return D.an && D.sh && D.ro && D.r2 && D.rev && D.ct; }

    /* ══ الموظّفين ══ */
    function files(){ try{ return ((typeof staff !== 'undefined' && staff) || []).filter(function(s){ return s && s.active !== false; }); }catch(e){ return []; } }
    function kf(r){ r = String(r || ''); return /نظاف|منظ/.test(r) ? 'cl' : /مساعد/.test(r) ? 'as' : /طب|مطبخ|شاف/.test(r) ? 'ck' : /مدير|مسؤول/.test(r) ? 'sup' : /[آأا]نس|[آأا]نيس|مرب/.test(r) ? 'an' : 'x'; }
    function ppl(){
        var o = [], seen = {}, A = D.an || {}, C = D.ct || {};
        function add(u, s){ var a = A[u] || null, c = C[u] || null; if(u) seen[u] = 1; if(a && a.disabled) return;
            var k = a ? ({ supervisor:'sup', cleaner:'cl', assistant:'as' })[a.role] || 'an' : c ? 'ck' : kf(s && s.role);
            o.push({ k:u && (a || c) ? u : 's' + s.id, uid:(a || c) ? u : '', sid:s ? String(s.id) : '', n:String((s && s.name) || (a || c || {}).name || '؟'), kind:k, from:s ? String(s.startDate || '2000-01-01').slice(0, 10) : '2000-01-01', to:s && s.endDate ? String(s.endDate).slice(0, 10) : '9999-12-31' }); }
        files().forEach(function(s){ add(s.uid && (A[s.uid] || C[s.uid]) ? s.uid : '', s); });
        Object.keys(A).forEach(function(u){ if(!seen[u] && A[u]) add(u, null); });   /* الطبّاخ المتعاقد موش من الفريق: الطبّاخة تبان كان عندها ملفّ */
        return o.sort(function(x, y){ return ORD[x.kind] - ORD[y.kind] || x.n.localeCompare(y.n, 'ar'); });
    }
    function per(k){ return ppl().filter(function(p){ return p.k === k; })[0] || null; }
    function edu(p){ return p.kind === 'an' || p.kind === 'sup'; }
    function grp(p){ return p.kind === 'cl' || p.kind === 'as' ? p.kind : 'ck'; }
    function can(p){ return edu(p) ? !!p.uid : !!p.sid; }                       /* نجّمو نسجّلو تناوبها؟ */

    /* ══ حساب السبت ══ */
    function day0(i){ return new Date(i + 'T12:00:00').getTime(); }
    function letter(R, d){ if(!R || !R.anchor) return ''; var w = Math.round((day0(d) - day0(R.anchor)) / 6048e5); return ((w % 2) + 2) % 2 === 0 ? 'A' : 'B'; }
    function R(p){ return edu(p) ? D.ro || {} : (D.r2 || {})[grp(p)] || {}; }
    function id(p){ return edu(p) ? p.uid : p.sid; }
    function TM(p){ var T = R(p).teams || {}; return { A:(T.A || {})[id(p)], B:(T.B || {})[id(p)], N:(T.N || {})[id(p)] }; }
    function rotOn(){ var r = D.ro || {}, T = r.teams || {}; return !!(r.anchor && (Object.keys(T.A || {}).length || Object.keys(T.B || {}).length)); }
    function inR(p){ if(edu(p)) return rotOn(); var t = TM(p); return !!(R(p).anchor && (t.A || t.B || t.N)); }
    function base(p, d){ if(!inR(p)) return p.uid ? !!(D.sh[p.uid] || {})[6] && F.shift(D.sh[p.uid], d) : true; var t = TM(p), l = letter(R(p), d); return !!(l && t[l]); }
    function ov(p, d){ var x = inR(p) ? ((R(p).sw || {})[d] || {})[id(p)] : undefined; return x === true || x === 1 ? true : x === false || x === 0 ? false : null; }
    function dh(p){ var x = ((D.sh || {})[p.uid] || {})[6] || {}, s = b.S(); return { f:x.from || s.satFrom || '07:00', t:x.to || s.satTo || '14:00' }; }
    function swp(p, d){ var L = R(p).swaps || {}, o = ''; if(edu(p)) Object.keys(L).forEach(function(k){ var x = L[k] || {}; if(x.d1 === d || x.d2 === d){ if(x.x === p.uid) o = x.y; else if(x.y === p.uid) o = x.x; } }); return o; }
    function rk(p, d){ var r = p.sid ? ((D.rev || {})[p.sid] || {})[d] : null; return !r || r.st === 'no' || !r.st ? '' : r.st === 'leave' ? 'leave' : r.st === 'abs' || r.kind === 'unjust' ? 'abs' : 'sick'; }
    /* c = اللي تسجّل */
    function cur(p, d){ var o = ov(p, d), h = F.rec(d, p.k) || {}, z = dh(p); return { w:o === null ? base(p, d) : o, f:h.f || z.f, t:h.t || z.t, hx:!!(h.f || h.t), why:h.why || '', rep:h.rep || '', note:h.note || '', ex:o !== null || !!(h.f || h.t || h.why) }; }
    function val(p, d){ return V.d === d && V.x[p.k] ? V.x[p.k] : cur(p, d); }
    function stat(p, d){ if(d < p.from || d > p.to) return 'out'; var v = val(p, d), a = rk(p, d); if(!v.w) return /leave|sick|abs/.test(v.why) ? 'off' : 'rest'; return a ? 'off' : 'work'; }
    function sats(m){ var L = [], d = m + '-01'; d = addD(d, (6 - dow(d) + 7) % 7); while(d.slice(0, 7) === m){ L.push(d); d = addD(d, 7); } return L; }
    function nxS(n){ var t = b.today(), d = addD(t, (6 - dow(t) + 7) % 7), L = []; for(var i = 0; i < n; i++) L.push(addD(d, i * 7)); return L; }
    function kidsN(d){ try{ return window._satKidsN ? window._satKidsN(d) : 0; }catch(e){ return 0; } }
    function hol(d){ return F.shut(d); }
    /* وصلها التذكير (الأربعاء 18:00) = تنشر */
    function pub(d){ var w = addD(d, -3), t = b.today(); return d >= t && (t > w || (t === w && b.HM() >= '18:00')); }
    function dl(d, y){ var p = d.split('-'); return DN[dow(d)] + ' ' + (+p[2]) + ' ' + MN[+p[1] - 1] + (y ? ' ' + p[0] : ''); }
    function ds(d){ var p = d.split('-'); return (+p[2]) + '/' + (+p[1]); }
    function hr(v){ return '<bdi>' + esc(v.f) + '</bdi> لـ <bdi>' + esc(v.t) + '</bdi>'; }
    function mi(x){ var m = /^(\d{1,2}):(\d\d)$/.exec(x || ''); return m ? +m[1] * 60 + +m[2] : null; }
    function span(f, t, sat){ var a = mi(f), z = mi(t); if(a === null || z === null || z <= a) return ''; var n = z - a, s = b.S(), full = sat ? (mi(s.satTo || '14:00') - mi(s.satFrom || '07:00') - 60) : 420; return Math.floor(n / 60) + ' س' + (n % 60 ? ' ' + (n % 60) + ' د' : '') + '، ' + (n >= full ? 'نهار كامل' : 'جزء من النهار'); }

    /* ══ 📅 الرزنامة ══ */
    function warn(d, W){
        var ed = W.filter(function(p){ return edu(p); }).length, k = kidsN(d), o = [];
        if(!ed) o.push('ما فماش حتّى أنيسة ولّا مسؤولة'); else if(ed < 2 && k) o.push('وحدة برك على ' + k + ' طفل');
        if(ppl().some(function(p){ return p.kind === 'cl' && can(p); }) && !W.some(function(p){ return p.kind === 'cl'; })) o.push('ما فماش منظّفة');
        return o;
    }
    function sets(d){ var o = { work:[], rest:[], off:[], out:[] }; ppl().forEach(function(p){ o[stat(p, d)].push(p); }); return o; }
    function tabs(){ return '<div class="tb"><button type="button" class="' + (V.tab === 'sat' ? 'on' : '') + '" onclick="FQU.tab(\'sat\')">رزنامة السبت</button><button type="button" class="' + (V.tab === 'hours' ? 'on' : '') + '" onclick="FQU.tab(\'hours\')">الموظّفين والأوقات</button></div>'; }
    function wait(t){ return { t:t, h:tabs() + b.empty('نحمّلو المعطيات…') }; }
    function reason(p, d){ var a = rk(p, d); return F.WHY[a] || F.WHY[val(p, d).why] || 'غياب'; }
    function pSat(){
        if(!ready()) return wait('الفريق'); var t = b.today(), m = V.m, p = m.split('-'), rq = D.ro.req || {}, n = Object.keys(rq).filter(function(k){ return rq[k] && rq[k].st === 'acc' && rq[k].d1 >= t; }).length;
        var h = tabs() + '<div class="mn"><button type="button" class="ic" aria-label="الشهر اللي قبل" onclick="FQU.mon(-1)">' + b.svg('chevron-right') + '</button><b>' + MN[+p[1] - 1] + ' ' + p[0] + '</b><button type="button" class="ic" aria-label="الشهر اللي بعد" onclick="FQU.mon(1)">' + b.svg('chevron-left') + '</button></div>';
        h += sats(m).map(function(d){
            if(hol(d)) return '<div class="sd old" style="cursor:default;"><p style="margin:0;"><span>' + dl(d) + '</span>' + b.K('الروضة مسكّرة', 'n') + '</p></div>';
            var o = sets(d), w = d >= t ? warn(d, o.work) : [];
            return '<div class="sd' + (d === t ? ' now' : d < t ? ' old' : '') + '" role="button" tabindex="0" onclick="FQU.day(' + q(d) + ')"><p><span>' + dl(d) + (rotOn() ? ' <small style="font-weight:500;font-size:14px;color:var(--m);">فرقة ' + (letter(D.ro, d) === 'A' ? 'أ' : 'ب') + '</small>' : '') + '</span>' + (d === t ? b.K('اليوم', 'g') : d < t ? b.K('فات', 'n') : '') + '</p>'
                + '<div class="sg"><i>يخدمو (' + o.work.length + ')</i><div class="pp">' + (o.work.map(function(x){ var v = val(x, d); return '<span class="cw">' + esc(x.n) + ' ' + hr(v) + '، ' + (/كامل/.test(span(v.f, v.t, 1)) ? 'كامل' : 'جزء') + '</span>'; }).join('') || '<span class="co">حتّى حدّ</span>') + '</div></div>'
                + (o.rest.length ? '<div class="sg"><i>راحة</i><div class="pp">' + o.rest.map(function(x){ return '<span class="cr">' + esc(x.n) + '</span>'; }).join('') + '</div></div>' : '')
                + (o.off.length ? '<div class="sg"><i>موش موجودين</i><div class="pp">' + o.off.map(function(x){ return '<span class="co">' + esc(x.n) + ' (' + reason(x, d) + ')</span>'; }).join('') + '</div></div>' : '')
                + (w.length ? '<div class="al" style="margin:10px 0 0;">' + b.svg('triangle-alert', 19) + '<span>' + w.join('، و') + '</span></div>' : '') + '</div>';
        }).join('');
        h += '<div class="c">' + b.row('undo-2', '', 'التبديلات والطلبات', n ? n + ' طلب يستنّى تأكيدك' : 'بين الأنيسات، والموازنة', b.svg('chevron-left', 20), 'FQU.old()') + '</div>';
        return { t:'الفريق', s:'اضغط على السبت باش تشوفو ولّا تبدّلو', h:h };
    }
    /* ══ نهار واحد ══ */
    function nCh(){ return Object.keys(V.x).length; }
    function pDay(){
        if(!ready()) return wait('السبت'); var d = V.d, t = b.today(), old = d < t, o = sets(d), w = warn(d, o.work), k = kidsN(d), h = '';
        if(old) h += '<div class="al nt">' + b.svg('history', 19) + '<span>نهار فات: للمراجعة برك.</span></div>';
        else if(w.length) h += '<div class="al">' + b.svg('triangle-alert', 19) + '<span>' + w.join('، و') + '</span></div>';
        function L(a, tt, f){ return a.length ? '<h4>' + tt + ' (' + a.length + ')</h4><div class="c">' + a.map(f).join('') + '</div>' : ''; }
        function R1(p, ic, c, s){ var v = val(p, d), sw = swp(p, d), e = [], wn = sw && ppl().filter(function(x){ return x.uid === sw; })[0]; if(v.rep){ var r = per(v.rep); if(r) e.push((v.w ? 'بلاصة ' : 'تعوّضها ') + esc(r.n)); } else if(wn) e.push('تبديل مع ' + esc(wn.n)); if(v.note) e.push(esc(v.note));
            var pu = d === t && p.uid ? (D.pu || {})[p.uid] || {} : {}, ch = V.x[p.k] ? b.K('ما تسجّلش', 'o') : pu['in'] ? b.K('وصلت ' + esc(pu['in'].at), 'g') : v.ex && !old ? b.K('استثناء', 'p') : '';
            return b.row(ic, c, esc(p.n), RN[p.kind] + (s ? '، ' + s : '') + (e.length ? '<br>' + e.join('، ') : ''), ch, old || !can(p) ? '' : 'FQU.who(' + q(p.k) + ')'); }
        h += L(o.work, 'يخدمو', function(p){ return R1(p, 'user-round', 'g', hr(val(p, d)) + '، ' + (span(val(p, d).f, val(p, d).t, 1).split('، ')[1] || '')); }) || '<h4>يخدمو (0)</h4>' + b.empty('حتّى حدّ في السبت هذا');
        h += L(o.rest, 'راحة', function(p){ return R1(p, 'user-round', 'n', can(p) ? '' : 'بلا حساب'); }) + L(o.off, 'موش موجودين', function(p){ return R1(p, 'user-round-x', 'o', reason(p, d)); });
        return { t:dl(d), s:(k ? k + ' طفل محسوبين' : 'ما فماش أطفال محجوزين') + (old ? '' : '، اضغط على إسم باش تبدّل'), h:h,
            f:nCh() ? '<div class="tl"><div><b>' + nCh() + (nCh() === 1 ? ' تبديل' : ' تبديلات') + '</b><small>مازالو ما تسجّلوش</small></div></div>' + '<div class="two">' + b.B('ألغيهم', 'FQU.undo()', 'l') + b.B(busy ? 'نسجّلو…' : 'سجّل', 'FQU.save()') + '</div>' : '' };
    }
    var W1 = null;
    function who(k){
        var p = per(k), d = V.d; if(!p || busy) return; var sw = swp(p, d);
        if(sw){ var o = ppl().filter(function(x){ return x.uid === sw; })[0]; return b.sheet('<h3>' + esc(p.n) + '</h3><p class="sub">عندها تبديل مسجّل مع ' + esc(o ? o.n : 'زميلتها') + ' في السبت هذا. باش تبدّلها، ألغي التبديل من «التبديلات والطلبات».</p><div class="one">' + b.B('امشي للتبديلات', 'FQU.old()') + b.B('سكّر', 'bbX()', 'l') + '</div>'); }
        W1 = Object.assign({ k:k }, val(p, d)); wDraw();
    }
    function wDraw(){
        var p = per(W1.k), d = V.d, bs = base(p, d), v = W1, h = '<h3>' + esc(p.n) + '</h3><p class="sub">' + dl(d) + '. العادة متاعها: ' + (bs ? 'تخدم' : 'راحة') + '. التبديل هوني يمسّ السبت هذا برك.</p>'
            + '<div class="sm"><button type="button" class="' + (v.w ? 'on' : '') + '" onclick="FQU.w(\'w\',1)">تخدم</button><button type="button" class="' + (v.w ? '' : 'on') + '" onclick="FQU.w(\'w\',0)">راحة</button></div>';
        if(v.w) h += '<div class="c" style="padding:11px 15px;"><div class="tt"><label>من<input type="time" id="fqF" value="' + esc(v.f) + '" onchange="FQU.wt()" oninput="FQU.wt()"></label><label>إلى<input type="time" id="fqT" value="' + esc(v.t) + '" onchange="FQU.wt()" oninput="FQU.wt()"></label></div><div class="hh" id="fqWh">' + span(v.f, v.t, 1) + '</div></div>';
        var WL = v.w ? ['rep','event','once','temp'] : ['leave','sick','abs','temp'];
        h += '<div class="lb">السبب (اختياري)</div><div class="cp">' + WL.map(function(x){ return '<button type="button" class="' + (v.why === x ? 'on' : '') + '" onclick="FQU.w(\'why\',\'' + x + '\')">' + F.WHY[x] + '</button>'; }).join('') + '</div>';
        if(!v.w || v.why === 'rep'){ var L = ppl().filter(function(x){ return x.k !== p.k && can(x) && edu(x) === edu(p) && (edu(p) || x.kind === p.kind) && stat(x, d) !== 'out' && !swp(x, d) && (v.w ? !val(x, d).w : (!val(x, d).w && !/leave|sick|abs/.test(val(x, d).why)) || v.rep === x.k); }); if(L.length) h += '<div class="lb">' + (v.w ? 'بلاصة شكون؟' : 'شكون تعوّضها؟') + '</div><div class="cp">' + L.map(function(x){ return '<button type="button" class="' + (v.rep === x.k ? 'on' : '') + '" onclick="FQU.w(\'rep\',' + q(x.k) + ')">' + esc(x.n) + '</button>'; }).join('') + '</div>'; }
        if(!v.w && bs) h += '<p class="sub">هوني يتبدّل التوقيت برك. كان الغياب ينقص من الخلاص، سجّلو من «الغيابات».</p>';
        h += '<div class="one">' + b.B('تمام', 'FQU.wOk()') + (cur(p, d).ex || V.x[p.k] ? b.B('رجّعها كيما العادة', 'FQU.wBase()', 'l') : '') + '</div>';
        var o = E('bbS'); if(o && o._fq) o.firstChild.innerHTML = h; else { o = b.sheet(h); o._fq = 1; }
    }
    function same(a, c){ return a.w === c.w && (!a.w || (a.f === c.f && a.t === c.t)) && (a.why || '') === (c.why || '') && (a.rep || '') === (c.rep || ''); }
    function put(p, v){ var c = cur(p, V.d); if(same(v, c)) delete V.x[p.k]; else V.x[p.k] = { w:v.w, f:v.f, t:v.t, why:v.why || '', rep:v.rep || '', note:v.note || '', ex:1 }; }
    function wOk(){
        var p = per(W1.k), v = W1, d = V.d; if(v.w){ FQU.wt(); if(mi(v.f) === null || mi(v.t) === null || mi(v.t) <= mi(v.f)){ var e = E('fqWh'); if(e){ e.className = 'hh er'; e.textContent = 'وقت الخروج لازم يكون بعد وقت الدخول'; } return; } }
        put(p, v);
        /* المعوّضة: الزوز يتبدّلو مع بعضهم */
        if(v.rep && !v.w){ var r = per(v.rep), rv = Object.assign({}, val(r, d), { w:true, why:'rep', rep:p.k }); if(!val(r, d).w){ rv.f = cur(p, d).f; rv.t = cur(p, d).t; } put(r, rv); }
        ppl().forEach(function(x){ var y = V.x[x.k]; if(y && y.w && y.rep === p.k && (v.w || v.rep !== x.k)) delete V.x[x.k]; });
        W1 = null; window.bbX(); rd();
    }

    /* ══ التسجيل: كلمة «تسجّل» كان بعد ما Firebase يأكّد ══ */
    function send(u, ok, done){
        if(busy) return; if(!b.net()) return b.toast('ما فماش أنترنت. ما تسجّل شي، وتبديلاتك قاعدة هوني', 1);
        busy = 1; rd(); var fin = 0, tm = setTimeout(function(){ if(!fin) b.toast('الأنترنت ثقيلة: مازلنا نستنّاو التأكيد. خلّي الصفحة محلولة', 1); }, 9000);
        var w = {}; Object.keys(u).forEach(function(k){ w[P + k] = u[k]; });
        return db.ref().update(w).then(function(){ fin = 1; clearTimeout(tm); busy = 0; done(); b.toast(ok); rd(); }, function(e){ fin = 1; clearTimeout(tm); busy = 0; b.toast(/PERMISSION/i.test((e && (e.code || e.message)) || '') ? 'ما تسجّلش: الحساب هذا ما عندوش الحقّ. تبديلاتك قاعدة هوني' : 'ما تسجّلش: ' + ((e && (e.code || e.message)) || 'خطأ') + '. تبديلاتك قاعدة هوني، عاود', 1); rd(); });
    }
    /* أوّل تبديل لوحدة موش في التناوب: ندخّلوها بنفس العادة متاعها توّا (حتى نهار ما يتبدّل) */
    function path(p){ return edu(p) ? 'tah/_satRota' : 'tah/_satRota2/' + grp(p); }
    function mark(p){ return edu(p) ? true : { n:p.n, u:p.uid || '' }; }
    function hist(){ var t = b.today(), d = addD(t, -((dow(t) + 1) % 7 || 7)), L = []; for(var i = 0; i < 12; i++) L.push(addD(d, -7 * i)); return L; }
    function mode(p){
        if(inR(p)){ var t = TM(p); if(t.A && t.B) return 'all'; if(t.A || t.B) return 'alt'; return nxS(30).some(function(d){ return ov(p, d) === true && !swp(p, d); }) ? 'sel' : 'none'; }
        var x = p.uid ? (D.sh[p.uid] || {})[6] : { mode:'all' }; return !x || x.off ? 'none' : x.mode === 'odd' || x.mode === 'even' ? 'alt' : 'all';
    }
    function teams(u, p, m, first){ var r = path(p) + '/teams/', an = anchorOf(p), k = id(p), A = m === 'all' || (m === 'alt' && first), B0 = m === 'all' || (m === 'alt' && !first); u[r + 'A/' + k] = A ? mark(p) : null; u[r + 'B/' + k] = B0 ? mark(p) : null; if(!edu(p)) u[r + 'N/' + k] = A || B0 ? null : mark(p); return function(d){ var l = letter({ anchor:an }, d); return l === 'A' ? A : B0; }; }
    function anchorOf(p){ return R(p).anchor || nxS(1)[0]; }
    function freeze(u, p, f){ hist().forEach(function(d){ if(d < p.from || d > p.to) return; var o = cur(p, d).w; if(o !== f(d)) u[path(p) + '/sw/' + d + '/' + id(p)] = o; }); }   /* اللي فات ما يتبدّلش (والخلاص متاعو) */
    function enrol(u, p){
        if(inR(p)) return; var L = edu(p) ? ppl().filter(function(x){ return edu(x) && x.uid; }) : [p], an = anchorOf(p); if(!R(p).anchor) u[path(p) + '/anchor'] = an;
        L.forEach(function(x){ var m = mode(x), a0 = letter({ anchor:an }, nxS(1)[0]) === 'A', f = teams(u, x, m, base(x, nxS(1)[0]) === a0); freeze(u, x, f); if(m === 'alt') nxS(12).forEach(function(d){ var c = cur(x, d).w; if(c !== f(d)) u[path(x) + '/sw/' + d + '/' + id(x)] = c; }); });
    }
    function chg(){ return Object.keys(V.x).map(function(k){ var p = per(k); return p ? { p:p, v:V.x[k], c:cur(p, V.d) } : null; }).filter(Boolean); }
    function save(yes){
        if(busy) return; var L = chg(), d = V.d; if(!L.length) return;
        if(d < b.today()) return b.toast('النهار فات', 1);
        if(pub(d) && yes !== 1 && yes !== 2) return b.sheet('<h3>البرنامج هذا وصل للفريق</h3><p class="sub">' + dl(d) + '. تذكير السبت خرج، والتبديل باش يغيّر:</p><div class="c">' + L.map(function(x){ return b.row('user-round', x.v.w ? 'g' : 'n', esc(x.p.n), (x.c.w ? 'تخدم ' + hr(x.c) : 'راحة') + ' ← ' + (x.v.w ? 'تخدم ' + hr(x.v) : 'راحة' + (x.v.why ? ' (' + F.WHY[x.v.why] + ')' : ''))); }).join('') + '</div><div class="one">' + b.B('سجّل واعلمهم في التطبيقة', 'bbX();FQU.save(1)') + b.B('سجّل من غير إعلام', 'bbX();FQU.save(2)', 'l') + b.B('خلّيه كيما هو', 'bbX()', 'l') + '</div>');
        var u = {}; L.forEach(function(x){ enrol(u, x.p); });
        L.forEach(function(x){ var p = x.p, v = x.v, bs = inR(p) || !(path(p) + '/teams/A/' + id(p) in u) ? base(p, d) : !!u[path(p) + '/teams/' + (letter({ anchor:anchorOf(p) }, d)) + '/' + id(p)], z = dh(p), own = v.w && (v.f !== z.f || v.t !== z.t);
            u[path(p) + '/sw/' + d + '/' + id(p)] = v.w === bs ? null : v.w;
            u['tah/_satHr/' + d + '/' + p.k] = own || v.why || v.rep ? { f:own ? v.f : null, t:own ? v.t : null, why:v.why || null, rep:v.rep || null, note:v.note || null, at:Date.now(), by:b.who() } : null; });
        send(u, 'تسجّل برنامج ' + dl(d), function(){ V.x = {}; if(yes === 1) L.forEach(function(x){ if(!x.p.uid) return; try{ db.ref(P + 'teamChat/dm_' + x.p.uid).push({ by:'الإدارة', uid:b.uid(), role:'admin', ts:Date.now(), text:'📅 تبدّل برنامجك ' + dl(d) + ': ' + (x.v.w ? 'عندك خدمة ' + x.v.f + ' → ' + x.v.t : 'راحة') }).catch(function(){}); }catch(e){} }); });
    }

    /* ══ ⏰ الموظّفين والأوقات ══ */
    function MT(p){ var m = mode(p), n = nxS(8).filter(function(d){ return !hol(d) && cur(p, d).w; })[0]; return m === 'all' ? 'كلّ سبت' : m === 'alt' ? 'سبت إيه، سبت لا' + (n ? '، الجاي ' + ds(n) : '') : m === 'sel' ? 'سبوت مختارة' + (n ? '، الجاي ' + ds(n) : '') : 'ما تخدمش السبت'; }
    function wkTxt(p){ var w = (D.sh || {})[p.uid]; if(!w) return 'التوقيت مازال ما تعمّرش'; var g = [1,2,3,4,5].map(function(i){ var x = w[i] || {}; return !w[i] || x.off ? 'راحة' : hr({ f:x.from || '؟', t:x.to || '؟' }); }), o = [], i = 0; while(i < 5){ var j = i; while(j < 4 && g[j + 1] === g[i]) j++; o.push((i === j ? DN[i + 1] : DN[i + 1] + ' → ' + DN[j + 1]) + ' ' + g[i]); i = j + 1; } return o.join('<br>'); }
    function pHours(){
        if(!ready()) return wait('الفريق'); var t = b.today(), L = ppl(), g = dow(t);
        var h = tabs() + '<div class="c">' + L.map(function(p){
            var pu = p.uid ? (D.pu || {})[p.uid] || {} : {}, on = t >= p.from && t <= p.to && F.works({ id:p.sid, uid:p.uid }, t, (D.sh || {})[p.uid]), a = rk(p, t);
            var c = !p.uid ? b.K('بلا حساب', 'n') : a ? b.K(F.WHY[a], 'o') : pu.out ? b.K('خرجت ' + esc(pu.out.at), 'n') : pu['in'] ? b.K('وصلت ' + esc(pu['in'].at), 'g') : g === 0 || !on ? b.K('راحة اليوم', 'n') : b.K('تخدم اليوم', 'g');
            return b.row('user-round', p.uid ? '' : 'n', esc(p.n), RN[p.kind] + '<br>' + (p.uid ? wkTxt(p) + '<br>' : '') + 'السبت: ' + (can(p) ? MT(p) + (mode(p) !== 'none' && p.uid ? '<br>وقت السبت: ' + hr(dh(p)) : '') : 'يحتاج حساب'), c, can(p) || p.uid ? 'FQU.edit(' + q(p.k) + ')' : '');
        }).join('') + '</div>';
        return { t:'الفريق', s:'اضغط على إسم باش تبدّل توقيتو', h:h };
    }
    function edit(k){
        var p = per(k) || ppl().filter(function(x){ return x.uid === k || x.sid === k; })[0]; if(!p) return b.toast('الحساب هذا ما لقيناهش', 1);
        var w = (D.sh || {})[p.uid] || {}, x = { p:p, k:p.k, w:{}, fr:'', to:'', err:{}, isNew:!(D.sh || {})[p.uid] };
        [1,2,3,4,5].forEach(function(i){ var y = w[i] || (x.isNew ? { from:'07:30', to:'17:00' } : { off:true }); x.w[i] = { on:!y.off, f:y.from || '', t:y.to || '', bf:y.bf || '', bt:y.bt || '', br:!!(y.bf && y.bt) }; });
        x.m = mode(p); x.sf = dh(p).f; x.st = dh(p).t; x.nx = cur0(p); x.sel = {}; nxS(16).forEach(function(d){ if(ov(p, d) === true && !swp(p, d)) x.sel[d] = 1; });
        V.e = x; V.e0 = snap(x); css(); b.page(pEdit, eBack); V.on = 1; top();
    }
    function cur0(p){ return base(p, nxS(1)[0]); }
    function snap(x){ return JSON.stringify([x.w, x.m, x.sf, x.st, x.m === 'alt' ? x.nx : 0, x.m === 'sel' ? Object.keys(x.sel).filter(function(d){ return x.sel[d]; }).sort() : 0]); }
    function dirty(){ return V.e && snap(V.e) !== V.e0; }
    function eBack(){ if(busy) return false; if(dirty()){ b.sheet('<h3>عندك تبديل ما تسجّلش</h3><p class="sub">كان تخرج توّا، التوقيت يقعد كيما كان.</p><div class="one">' + b.B('كمّل وسجّل', 'bbX();FQU.eSave()') + b.B('اخرج بلا تسجيل', 'bbX();FQU.eOut()', 'l') + '</div>'); return false; } eOut(); return false; }
    function eOut(){ V.e = null; go(V.tab === 'sat' && V.d ? 'day' : V.tab); }
    function hint(x, i){ var y = x.w[i]; if(!y.on) return ['', 0]; var a = mi(y.f), z = mi(y.t); if(a === null || z === null) return ['كمّل الوقتين', 1]; if(z <= a) return ['وقت الخروج لازم يكون بعد وقت الدخول', 1]; if(y.br){ var c = mi(y.bf), e = mi(y.bt); if(c === null || e === null) return ['كمّل وقت الراحة، ولّا نحّيها', 1]; if(e <= c || c < a || e > z) return ['الراحة لازم تكون وسط وقت الخدمة', 1]; } return [span(y.f, y.t) + (z - a > 720 ? '. تثبّت: أكثر من 12 ساعة' : ''), 0]; }
    function sHint(x){ if(x.m === 'none') return ['', 0]; var a = mi(x.sf), z = mi(x.st); if(a === null || z === null) return ['كمّل الوقتين', 1]; if(z <= a) return ['وقت الخروج لازم يكون بعد وقت الدخول', 1]; return [span(x.sf, x.st, 1), 0]; }
    function T2(i, f, t, a, z, er){ return '<div class="tt"><label>' + a + '<input type="time" class="' + (er ? 'er' : '') + '" value="' + esc(f) + '" oninput="FQU.et(' + i + ',0,this.value)" onchange="FQU.et(' + i + ',0,this.value)"></label><label>' + z + '<input type="time" class="' + (er ? 'er' : '') + '" value="' + esc(t) + '" oninput="FQU.et(' + i + ',1,this.value)" onchange="FQU.et(' + i + ',1,this.value)"></label></div>'; }
    function pEdit(){
        var x = V.e; if(!x) return wait(''); var p = x.p, h = '', S1 = nxS(1)[0];
        if(p.uid){
            h += '<h4>الإثنين → الجمعة</h4><div class="c" style="padding:12px 15px;">' + T2(0, x.fr, x.to, 'من', 'إلى') + '<div class="one" style="margin:9px 0 0;">' + b.B('حطّ الوقت هذا في الخمسة أيّام', 'FQU.quick()', 'l') + '</div></div><div class="c">';
            [1,2,3,4,5].forEach(function(i){ var y = x.w[i], n = hint(x, i); h += '<div class="hd"><p><span>' + DN[i] + '</span><small>' + (y.on ? 'يخدم' : 'راحة') + '</small><button type="button" class="tg' + (y.on ? ' on' : '') + '" role="switch" aria-checked="' + y.on + '" aria-label="' + DN[i] + ' نهار خدمة" onclick="FQU.on(' + i + ')"></button></p>'
                + (y.on ? T2(i, y.f, y.t, 'الدخول', 'الخروج', n[1]) + (y.br ? T2(10 + i, y.bf, y.bt, 'الراحة من', 'إلى', n[1]) : '') + '<div class="hh' + (n[1] ? ' er' : '') + '" id="fqh' + i + '">' + n[0] + '</div><button type="button" class="lk" onclick="FQU.brk(' + i + ')">' + (y.br ? 'نحّي الراحة' : 'زيد راحة في الوسط') + '</button>' : '') + '</div>'; });
            h += '</div>';
        }
        if(can(p)){
            var n2 = sHint(x), W = nxS(1)[0], W2 = nxS(2)[1];
            h += '<h4 id="fqSat">السبت</h4><div class="c" style="padding:12px 15px;"><div class="sm">' + [['all','كلّ سبت'],['alt','سبت إيه، سبت لا'],['sel','سبوت نختارهم'],['none','ما تخدمش السبت']].map(function(m){ return '<button type="button" class="' + (x.m === m[0] ? 'on' : '') + '" onclick="FQU.sm(\'' + m[0] + '\')">' + m[1] + '</button>'; }).join('') + '</div>';
            if(x.m === 'alt') h += '<div class="lb">أوّل سبت تخدمو</div><div class="cp in"><button type="button" class="' + (x.nx ? 'on' : '') + '" onclick="FQU.nx(1)">' + dl(W) + '</button><button type="button" class="' + (x.nx ? '' : 'on') + '" onclick="FQU.nx(0)">' + dl(W2) + '</button></div>';
            if(x.m === 'sel') h += '<div class="lb">اختار السبوت اللي تخدمهم</div><div class="cp in">' + nxS(16).filter(function(d){ return !hol(d); }).map(function(d){ return '<button type="button" class="' + (x.sel[d] ? 'on' : '') + '" onclick="FQU.pk(' + q(d) + ')">' + ds(d) + '</button>'; }).join('') + '</div>';
            if(x.m !== 'none' && p.uid) h += T2(6, x.sf, x.st, 'الدخول', 'الخروج', n2[1]) + '<div class="hh' + (n2[1] ? ' er' : '') + '" id="fqh6">' + n2[0] + '</div>';
            var ex = nxS(10).filter(function(d){ return cur(p, d).ex && !(x.m === 'sel' && x.sel[d]); }); if(ex.length) h += '<p class="sub" style="margin:9px 2px 0;">عندها استثناء في: ' + ex.map(ds).join('، ') + '. يقعد كيما هو.</p>';
            h += '</div>';
        }
        if(p.uid) h += '<div class="one">' + b.B('نفس التوقيت لموظّف آخر', 'FQU.cp()', 'l') + '</div>';
        return { t:esc(p.n), s:RN[p.kind], h:h, f:'<div class="one" style="margin:0;"><button type="button" ' + (busy ? 'disabled' : '') + ' onclick="FQU.eSave()">' + (busy ? 'نسجّلو…' : 'سجّل التوقيت') + '</button></div>' };
    }
    function bad(){ var x = V.e, o = ''; if(x.p.uid) [1,2,3,4,5].forEach(function(i){ if(!o && x.w[i].on && hint(x, i)[1]) o = DN[i] + ': ' + hint(x, i)[0]; }); if(!o && can(x.p) && x.p.uid && x.m !== 'none' && sHint(x)[1]) o = 'السبت: ' + sHint(x)[0]; if(!o && x.m === 'sel' && !Object.keys(x.sel).some(function(d){ return x.sel[d]; })) o = 'اختار على الأقلّ سبت واحد'; return o; }
    function row5(y, o){ var r = Object.assign({}, o || {}, { from:y.f, to:y.t, off:!y.on }); if(y.on && y.br){ r.bf = y.bf; r.bt = y.bt; } else { delete r.bf; delete r.bt; } return r; }
    function eSave(yes){
        if(busy || !V.e) return; var a = document.activeElement; if(a && a.blur) a.blur(); var x = V.e, p = x.p, er = bad(); if(er) return b.toast(er, 1);
        if(!dirty() && !x.isNew) return b.toast('ما فماش تبديل');
        var u = {}, w0 = (D.sh || {})[p.uid] || {}, e0 = JSON.parse(V.e0), satCh = JSON.stringify([x.m, x.m === 'alt' ? x.nx : 0, x.m === 'sel' ? 1 : 0]) !== JSON.stringify([e0[1], e0[4], e0[1] === 'sel' ? 1 : 0]) || (x.m === 'sel' && snap(x) !== V.e0);
        if(p.uid){
            [1,2,3,4,5].forEach(function(i){ var n = row5(x.w[i], w0[i]); if(x.isNew || JSON.stringify(x.w[i]) !== JSON.stringify(e0[0][i])) u['workShifts/' + p.uid + '/' + i] = n; });
            if(x.isNew || satCh || x.sf !== e0[2] || x.st !== e0[3]) u['workShifts/' + p.uid + '/6'] = Object.assign({}, w0[6] || {}, { from:x.sf, to:x.st, off:x.m === 'none' || x.m === 'sel', mode:'all' });
        }
        if(satCh && can(p)){
            enrol(u, p); var an = anchorOf(p), a0 = letter({ anchor:an }, nxS(1)[0]) === 'A', f = teams(u, p, x.m, !!x.nx === a0); freeze(u, p, f);
            nxS(40).forEach(function(d){ var o = ov(p, d), k = path(p) + '/sw/' + d + '/' + id(p); if(swp(p, d)) return; delete u[k];
                if(x.m === 'sel'){ if(x.sel[d]) u[k] = true; else if(o === true) u[k] = null; }
                else if(o === true && e0[1] === 'sel') u[k] = null; else if(o !== null && o === f(d)) u[k] = null; });
        }
        var hit = nxS(2).filter(function(d){ return pub(d) && satCh; })[0];
        if(hit && !yes) return b.sheet('<h3>سبت ' + ds(hit) + ' وصل للفريق</h3><p class="sub">تذكير السبت خرج. التوقيت الجديد متاع ' + esc(p.n) + ' يمسّ السبت هذا زادة.</p><div class="one">' + b.B('سجّل', 'bbX();FQU.eSave(1)') + b.B('استنّى', 'bbX()', 'l') + '</div>');
        if(!Object.keys(u).length) return b.toast('ما فماش تبديل');
        return send(u, 'تسجّل توقيت ' + p.n, function(){ x.isNew = false; V.e0 = snap(x); setTimeout(function(){ if(V.e === x && !dirty()) edit(x.k); }, 250); });
    }
    var C1 = {};
    function cp(){ if(dirty()) return b.toast('سجّل التوقيت هذا الأوّل', 1); C1 = {}; cpD(); }
    function cpD(){ var L = ppl().filter(function(x){ return x.uid && x.k !== V.e.k; }), h = '<h3>نفس التوقيت لـ…</h3><p class="sub">أيّام الإثنين → الجمعة ووقت السبت. شكون يخدم أنهي سبت ما يتبدّلش.</p><div class="cp">' + L.map(function(x){ return '<button type="button" class="' + (C1[x.k] ? 'on' : '') + '" onclick="FQU.cpT(' + q(x.k) + ')">' + esc(x.n) + '</button>'; }).join('') + '</div><div class="one">' + b.B('سجّل', 'FQU.cpGo()') + b.B('سكّر', 'bbX()', 'l') + '</div>', o = E('bbS'); if(o && o._fq) o.firstChild.innerHTML = h; else { o = b.sheet(h); o._fq = 1; } }
    function cpGo(){
        var L = Object.keys(C1).filter(function(k){ return C1[k]; }), s = (D.sh || {})[V.e.p.uid] || {}, u = {}; if(!L.length) return b.toast('اختار إسم', 1); if(!s[1] && !s[5]) return b.toast('التوقيت هذا مازال ما تسجّلش', 1);
        L.forEach(function(k){ var p = per(k), w = (D.sh || {})[p.uid] || {}; [1,2,3,4,5].forEach(function(i){ if(s[i]) u['workShifts/' + p.uid + '/' + i] = s[i]; }); if(s[6]) u['workShifts/' + p.uid + '/6'] = Object.assign({}, w[6] || { off:true, mode:'all' }, { from:s[6].from || '', to:s[6].to || '' }); });
        window.bbX(); send(u, 'التوقيت تنسخ لـ' + L.length, function(){});
    }

    /* ══ التنقّل ══ */
    function top(){ var p = E('bbP'); if(p) p.scrollTop = 0; }
    function out(){ V.on = 0; V.d = ''; V.x = {}; V.e = null; }
    function go(t){
        css(); V.on = 1;
        if(t === 'day'){ b.page(pDay, function(){ if(busy) return false; if(nCh()){ b.sheet('<h3>عندك تبديلات ما تسجّلتش</h3><p class="sub">كان تخرج توّا يتنحّاو.</p><div class="one">' + b.B('سجّل', 'bbX();FQU.save()') + b.B('اخرج بلا تسجيل', 'bbX();FQU.undo();FQU.tab(\'sat\')', 'l') + '</div>'); return false; } V.d = ''; go('sat'); return false; }); }
        else { V.tab = t; V.d = ''; b.page(t === 'hours' ? pHours : pSat, function(){ out(); }); }
        top();
    }
    window.FQU = {
        open:function(t, x){ bind(); if(!V.m) V.m = b.today().slice(0, 7); V.x = {}; V.d = ''; V.e = null; if(t === 'edit'){ var n = 0; V.tab = 'hours'; go('hours'); (function w(){ if(ready() && (files().length || n > 20)) return edit(x); if(n++ < 80) setTimeout(w, 100); })(); return; } if(t === 'day' && x){ V.m = x.slice(0, 7); V.tab = 'sat'; V.d = x; return go('day'); } go(t === 'hours' ? 'hours' : 'sat'); },
        tab:function(t){ go(t); }, mon:function(n){ var p = V.m.split('-'), d = new Date(+p[0], +p[1] - 1 + n, 1); V.m = d.getFullYear() + '-' + b.pad(d.getMonth() + 1); rd(); top(); },
        day:function(d){ V.d = d; V.x = {}; go('day'); }, who:who, wOk:wOk, save:save, edit:edit, eSave:eSave, eOut:eOut, cp:cp, cpGo:cpGo,
        w:function(k, v){ if(W1.w && E('fqF')) FQU.wt(); if(k === 'w'){ var n = !!v; if(n !== W1.w){ W1.w = n; W1.why = ''; W1.rep = ''; } } else if(k === 'why'){ W1.why = W1.why === v ? '' : v; if(W1.w && W1.why !== 'rep') W1.rep = ''; } else W1[k] = W1[k] === v ? '' : v; wDraw(); },
        wt:function(){ var f = E('fqF'), t = E('fqT'), h = E('fqWh'); if(!f || !t || !W1) return; W1.f = f.value; W1.t = t.value; if(h){ var s = span(W1.f, W1.t, 1); h.className = 'hh' + (s ? '' : ' er'); h.textContent = s || 'وقت الخروج لازم يكون بعد وقت الدخول'; } },
        wBase:function(){ var p = per(W1.k), z = dh(p), r = val(p, V.d).rep; put(p, { w:base(p, V.d), f:z.f, t:z.t, why:'', rep:'' }); if(r && V.x[r] && V.x[r].rep === p.k) delete V.x[r]; W1 = null; window.bbX(); rd(); },
        undo:function(){ V.x = {}; rd(); },
        et:function(i, z, v){ var x = V.e; if(!x) return; if(i === 0){ x[z ? 'to' : 'fr'] = v; return; } if(i === 6) x[z ? 'st' : 'sf'] = v; else if(i > 10) x.w[i - 10][z ? 'bt' : 'bf'] = v; else x.w[i][z ? 't' : 'f'] = v; var j = i > 10 ? i - 10 : i, h = E('fqh' + j), n = j === 6 ? sHint(x) : hint(x, j); if(h){ h.textContent = n[0]; h.className = 'hh' + (n[1] ? ' er' : ''); } },
        on:function(i){ var y = V.e.w[i]; y.on = !y.on; if(y.on && !y.f){ var g = [1,2,3,4,5].map(function(j){ return V.e.w[j]; }).filter(function(z){ return z.on && z.f && z.t; })[0]; y.f = g ? g.f : '07:30'; y.t = g ? g.t : '17:00'; } rd(); },
        brk:function(i){ var y = V.e.w[i]; y.br = !y.br; if(y.br && !y.bf){ y.bf = '12:00'; y.bt = '13:00'; } rd(); },
        quick:function(){ var x = V.e; var a = mi(x.fr), z = mi(x.to); if(a === null || z === null) return b.toast('حطّ الوقتين الأوّل', 1); if(z <= a) return b.toast('وقت الخروج لازم يكون بعد وقت الدخول', 1); [1,2,3,4,5].forEach(function(i){ x.w[i].on = true; x.w[i].f = x.fr; x.w[i].t = x.to; }); rd(); },
        sm:function(m){ V.e.m = m; rd(); }, nx:function(n){ V.e.nx = !!n; rd(); }, pk:function(d){ V.e.sel[d] = !V.e.sel[d]; rd(); }, cpT:function(k){ C1[k] = !C1[k]; cpD(); },
        old:function(){ window.bbX(); out(); b.shut(); var f = window.srOpen; while(f && f._fq) f = f._fq; if(f) f(); },
        _t:{ ppl:ppl, cur:cur, base:base, mode:mode, sets:sets, D:D, V:V }
    };
})();
