/* 👋 الطفل الضيف نهار السبت (31/12). موش مرسّم، وما يدخلش في عدد الأطفال.
   tah/_dhayf/{gid} = { nm, gd, ph, d, cls, from, to, al (حساسية: توصل للطبخ), nt, pr, ref, by, uid, ts, dl, att:{in:{t,by,uid}, out:{t,by,uid,who}}, x:{w,by,uid,ts}, log:{} }
   الفلوس في بلايصهم العاديين: extras/{gid}/{شهر}/sat_{نهار} • mealOrders/{نهار}/{gid} • satBookings/{نهار}/{gid} (guest:1) • payLog/{gid}
   gid = dhf_{نهار}_{بصمة الإسم والتليفون}: نفس الضيف في نفس السبت ما يتسجّلش مرّتين */
(function(){
    'use strict';
    if(window.DHF || !window._bb) return;
    var b = window._bb, P = 'GestionPetitAnge/', T = P + 'tah/', E = b.E, esc = b.esc, q = b.q, row = b.row, B = b.B, K = b.K, SV = firebase.database.ServerValue;
    var MN = ['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'], ML = [['breakfast','الفطور','mealBreakfast'],['morning','لمجة الصباح','mealMorning'],['evening','لمجة العشية','mealEvening']];
    var OPN = '', NW = 0, G = null, F = null, S0 = null, VW = 'up', HB = '', BUSY = 0, OKR = 0, GD = 'طفل ضيف';
    function admin(){ return !!window._isAdmin; }
    var QME = null;
    function can(){ return admin() || !!(QME && QME.on === true && QME.gst === true); }
    function dm(i){ return (+i.slice(8)) + ' ' + MN[+i.slice(5, 7) - 1]; }
    function dl(i){ return (i === b.today() ? 'اليوم، ' : '') + 'السبت ' + dm(i); }
    function addD(i, n){ var d = new Date(i + 'T12:00:00'); d.setDate(d.getDate() + n); return b.iso(d); }
    function now(){ return window.paLink ? window.paLink.now() : Date.now(); }
    function M(x){ return '<b class="qm">' + b.f1(x) + ' <i>د.ت</i></b>'; }
    function price(){ return b.num(b.S().satPrice); }
    function r3(x){ return Math.round(x * 1000) / 1000; }
    function lim(p, ms){ return new Promise(function(ok, ko){ var t = setTimeout(function(){ ko(new Error('net')); }, ms); p.then(function(v){ clearTimeout(t); ok(v); }, function(e){ clearTimeout(t); ko(e); }); }); }
    function get(p){ var r = db.ref(p); return (r.get ? r.get() : r.once('value')).then(function(s){ return s.val(); }); }
    function vals(){ return Object.keys(G || {}).map(function(k){ return Object.assign({ id:k }, G[k]); }); }
    function css(){
        b.css(); if(E('dfCss')) return; var s = document.createElement('style'); s.id = 'dfCss';
        s.textContent = '.bbx .qm{display:inline-block!important;flex:none;font-size:18px!important;white-space:nowrap}.bbx .qm i{font-style:normal;font-size:12.5px;font-weight:500;color:var(--m)}.bbx .dch{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}body .bbx .dch button{width:auto;min-height:44px;padding:7px 15px;border-radius:15px;background:#fff;color:var(--t);font-size:15px;font-weight:600}body .bbx .dch button.on{background:var(--a);color:#fff}.bbx .dfl{display:block;margin:2px 5px 5px;font-size:14.5px;font-weight:700}.bbx .dln{display:flex;align-items:center;gap:10px;min-height:42px;font-size:16px}.bbx .dln span{flex:1}.bbx .dln.tt{color:var(--a);font-weight:700}.bbx a.dtl{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:17px;background:#fff;color:var(--a);box-shadow:inset 0 0 0 1.5px var(--l);font-weight:700;font-size:16px;text-decoration:none}'
            + 'body .bbx button.tg{flex:none;width:54px;height:32px;min-height:32px;padding:0;border-radius:16px;background:#cfd2df;position:relative}body .bbx button.tg:after{content:"";position:absolute;right:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .15s}body .bbx button.tg.on{background:#0f7d5c}body .bbx button.tg.on:after{transform:translateX(-22px)}';
        document.head.appendChild(s);
    }

    /* ══ البيانات ══ */
    function bind(){
        var u = b.uid(); if(!u || HB === u) return; HB = u; var ad = admin(), f = addD(b.today(), ad ? -120 : -1);
        db.ref(T + '_dhayf').orderByChild('d').startAt(f).on('value', function(s){ G = s.val() || {}; vals().forEach(function(g){ if(!g.x && g.d >= addD(b.today(), -1)) live(g); }); b.draw(); re(); }, function(){ G = G || {}; HB = ''; b.draw(); });
        if(ad){ OKR = 1; return; }
        db.ref(P + 'anissas/' + u + '/qb').on('value', function(s){ QME = s.val() || {}; b.draw(); }, function(){});
        /* القواعد القديمة تخلّي أيّ واحد يقرا: وقتها ما نسجّلوش أرقام الأولياء */
        db.ref(T + '_dhayfL').once('value').then(function(){ OKR = -1; b.draw(); }, function(){ OKR = 1; b.draw(); });
    }
    function re(){ try{ if(window._anView === 'satv' && window.renderAnissaApp) window.renderAnissaApp(); }catch(e){} }
    var LX = {};
    function live(g){
        if(LX[g.id] || g.x && !admin()) return; var z = LX[g.id] = { n:0 }, f = function(k){ return function(s){ z[k] = s.val() || {}; z.n++; b.draw(); re(); if(OPN === g.id && E('bbS') && !BUSY) op(g.id, NW); }; };
        db.ref(P + 'extras/' + g.id).on('value', f('x'), function(){}); db.ref(P + 'mealOrders/' + g.d + '/' + g.id).on('value', f('m'), function(){});
    }
    function ex(g){ var z = LX[g.id]; if(z && z.x) return ((z.x[g.d.slice(0, 7)] || {})['sat_' + g.d]) || null; return ((((window._extras || {})[g.id] || {})[g.d.slice(0, 7)] || {})['sat_' + g.d]) || null; }
    function mo(g){ var z = LX[g.id]; if(z && z.m) return z.m; var v = {}; try{ v = (mealOrders || {})[g.d] || {}; }catch(e){} return v[g.id] || {}; }
    function mealsOf(g){ var o = mo(g); return ML.filter(function(m){ return o[m[0]] && o[m[0]].status === 'confirmed'; }); }
    /* الحساب: اللي عليه واللي تخلّص (نفس الحقول متاع الأطفال الكلّ) */
    function acc(g){
        var x = ex(g), o = mo(g), r = { due:0, sat:0, meal:0 };
        if(x){ if(x.paid) r.sat = b.num(x.priceFull != null ? x.priceFull : x.amount); else { r.sat = b.num(x.partPaid); if(!x.cancelled) r.due += b.num(x.amount); } }
        ML.forEach(function(m){ var y = o[m[0]]; if(!y || typeof y !== 'object') return; if(y.settled) r.meal += b.num(y.priceFull != null ? y.priceFull : y.price); else { r.meal += b.num(y.partPaid); if(y.status === 'confirmed') r.due += b.num(y.price); } });
        r.wait = window.QBU && window.QBU.wait ? window.QBU.wait(g.id) : 0; r.due = r3(Math.max(0, r.due - r.wait)); r.paid = r3(r.sat + r.meal + r.wait); return r;
    }
    function kid(c){ var g = (G || {})[c]; return /^dhf_/.test(String(c)) ? { id:String(c), name:g ? g.nm : GD, guest:1, familyId:'', life:{ cls:'طفل ضيف' } } : null; }

    /* ══ القائمة ══ */
    function stK(g){ if(g.x) return K('تلغى', 'n'); var a = acc(g); return a.due > 0 ? K((a.paid > 0 ? 'باقي ' : 'عليه ') + b.f1(a.due) + ' د.ت', 'o') : a.paid > 0 ? K('خالص', 'g') : ''; }
    function sub(g){ var m = mealsOf(g), A = g.att || {}; return bd(g.ref) + '، من ' + bd(g.from) + ' لـ ' + bd(g.to) + (g.cls ? '، ' + esc(b.nick(g.cls)) : '') + (m.length ? '، ' + m.map(function(z){ return z[1]; }).join(' و') : '') + (g.al ? '، حساسية: ' + esc(g.al) : '') + (A.out ? '. خرج ' + b.HM(A.out.t) : A.in ? '. دخل ' + b.HM(A.in.t) : ''); }
    function bd(x){ return '<bdi>' + esc(x) + '</bdi>'; }
    function grow(g){ return row('user-round', g.x ? 'n' : 'p', esc(g.nm), sub(g), stK(g), 'DHF.op(' + q(g.id) + ')'); }
    function bad(){ return !G || !OKR ? 'لحظة…' : OKR === -1 ? 'الطفل الضيف يستنّى قواعد Firebase الجديدة. كلّم الإدارة.' : !can() ? 'الإدارة ما عطاتكش صلاحية الطفل الضيف.' : ''; }
    function pHome(){
        css(); var x = bad(), t = b.today(), h = ''; if(x) return { t:GD, s:'السبت', h:b.empty(x) };
        if(!(price() > 0)) h += '<div class="w x">سوم السبت موش مكتوب في الإعدادات. ما نسجّلو حتّى ضيف قبل ما ' + (admin() ? 'تكتبو.' : 'الإدارة تكتبو.') + '</div>';
        h += '<div class="one">' + B('سجّل طفل ضيف', 'DHF.add()', '', 'plus').replace('<button', '<button' + (price() > 0 ? '' : ' disabled')) + '</div>';
        var V = vals(), U = V.filter(function(g){ return !g.x && g.d >= t; }), D = V.filter(function(g){ return !g.x && g.d < t; }), X = V.filter(function(g){ return g.x; });
        if(admin()) h += '<div class="tb">' + [['up','الجايين',U.length],['old','اللي فاتو',D.length],['x','الملغيين',X.length]].map(function(z){ return '<button type="button" class="' + (VW === z[0] ? 'on' : '') + '" onclick="DHF.vw(\'' + z[0] + '\')">' + z[1] + (z[2] ? ' (' + z[2] + ')' : '') + '</button>'; }).join('') + '</div>';
        var L = admin() ? { up:U, old:D, x:X }[VW] : U, by = {}; L.forEach(function(g){ (by[g.d] = by[g.d] || []).push(g); });
        var ds = Object.keys(by).sort(); if(VW !== 'up' && admin()) ds.reverse();
        ds.forEach(function(d){ var l = by[d].sort(function(a, c){ return String(a.nm).localeCompare(String(c.nm), 'ar'); }); h += '<h4>' + dl(d) + ' (' + l.length + ')</h4><div class="c">' + l.map(grow).join('') + '</div>'; });
        if(!ds.length) h += b.empty(VW === 'x' && admin() ? 'ما فمّا حتّى ضيف تلغى.' : VW === 'old' && admin() ? 'ما فمّا حتّى ضيف قبل.' : 'ما فمّا حتّى ضيف مسجّل للأسبات الجاية.');
        if(admin()) h += '<h4>الإعدادات</h4><div class="c">' + row('calendar-days', '', 'سوم السبت للضيف', price() > 0 ? b.f1(price()) + ' د.ت، نفس سوم المرسّم' : 'موش مكتوب', b.svg('chevron-left', 20), 'DHF.pr()')
            + row('utensils', '', 'وجبات السبت', b.S().mealSatOn ? 'محلولة: الضيف ينجّم يحجز بنفس السوم' : 'مسكّرة: الضيف يجيب ماكلتو', '<button type="button" role="switch" aria-checked="' + !!b.S().mealSatOn + '" aria-label="وجبات السبت" class="tg' + (b.S().mealSatOn ? ' on' : '') + '" onclick="DHF.ml()"></button>')
            + row('clock', '', 'الفريق يسجّل ضيف نهار السبت بيدو', b.S().dhayfSame ? 'مسموح' : 'لا: بعد الجمعة 20:00، الإدارة برك', '<button type="button" role="switch" aria-checked="' + !!b.S().dhayfSame + '" aria-label="تسجيل نهار السبت" class="tg' + (b.S().dhayfSame ? ' on' : '') + '" onclick="DHF.sm()"></button>') + '</div><div class="sub">شكون من الفريق ينجّم يسجّل الضيوف؟ من «صلاحيات» في الفريق، قسم القبض.</div>';
        return { t:GD, s:'السبت، بلا ترسيم', h:h };
    }
    function open(c){ bind(); if(admin() && window.qabdNeed) window.qabdNeed(); b.page(pHome); if(c) setTimeout(function(){ op(c); }, 300); }

    /* ══ التسجيل ══ */
    function sats(){
        var t = b.today(), L = []; try{ L = window.satsAhead() || []; }catch(e){}
        if(new Date(t + 'T12:00:00').getDay() === 6 && (b.S().holidays || []).indexOf(t) === -1 && b.HM() < (b.S().satTo || '14:00')) L = [t].concat(L);
        if(!admin()) L = L.filter(function(i){ if(i === t) return !!b.S().dhayfSame; try{ return window.satOpen(i) || (b.S().dhayfSame && i > t); }catch(e){ return true; } });
        return L;
    }
    function clss(){ var o = {}; b.STU().forEach(function(s){ if(s && !s.archived && s.life && s.life.cls) o[s.life.cls] = 1; }); return Object.keys(o).sort(); }
    function menu(d, k){ var m = {}; try{ m = ((mealMenu || {})['السبت'] || {})[k] || {}; }catch(e){} return String(m.text || '').trim(); }
    /* الوجبات: كان الإدارة حلّت السبت، وعندها سوم، وما فاتش أجلها */
    function mAv(d){ if(!b.S().mealSatOn) return []; return ML.filter(function(m){ if(!(b.num(b.S()[m[2]]) > 0)) return false; if(d > b.today()) return true; var c = '07:30'; try{ c = mealCutHM(); }catch(e){} return d === b.today() && b.HM() < c; }); }
    function tot(){ return r3(price() + mAv(F.d).reduce(function(a, m){ return a + (F.ml[m[0]] ? b.num(b.S()[m[2]]) : 0); }, 0)); }
    function add(){ var L = sats(); if(!L.length) return b.toast('فات أجل التسجيل (الجمعة 20:00). كلّم الإدارة', 1); F = { d:L[0], nm:'', gd:'', ph:'', cls:'', from:b.S().satFrom || '07:00', to:b.S().satTo || '14:00', al:'', nt:'', ml:{} }; b.page(pForm, back); }
    function back(){ F = null; b.page(pHome); return false; }
    function inp(k, t, ph, a){ return '<label class="dfl" for="df_' + k + '">' + t + '</label><input id="df_' + k + '" autocomplete="off" placeholder="' + ph + '" value="' + esc(F[k]) + '" oninput="DHF.f(\'' + k + '\',this.value)"' + (a || '') + '>'; }
    function pForm(){
        css(); var ed = F.id, L = sats(), A = mAv(F.d), h = '';
        if(!ed) h += '<div class="dfl">أنهي سبت؟</div><div class="dch">' + L.map(function(i){ return '<button type="button" class="' + (F.d === i ? 'on' : '') + '" onclick="DHF.f(\'d\',\'' + i + '\',1)">' + (i === b.today() ? 'اليوم' : dm(i)) + '</button>'; }).join('') + '</div>';
        h += inp('nm', 'إسم الطفل ولقبو', 'مثلاً: ياسين بن علي', ' maxlength="70"') + '<div id="dfOld">' + oldH() + '</div>' + inp('gd', 'إسم الوليّ', 'شكون جابو؟', ' maxlength="70"') + inp('ph', 'تليفون الوليّ', '8 أرقام', ' inputmode="tel" dir="ltr" maxlength="16" style="text-align:right"');
        h += '<div class="two" style="margin-top:0"><div>' + inp('from', 'من', '', ' type="time"') + '</div><div>' + inp('to', 'لـ', '', ' type="time"') + '</div></div>';
        var C = clss(); if(C.length) h += '<div class="dfl">مع أنهي قسم؟ (اختياري)</div><div class="dch">' + C.map(function(c){ return '<button type="button" class="' + (F.cls === c ? 'on' : '') + '" onclick="DHF.f(\'cls\',' + q(c) + ',1)">' + esc(b.nick(c)) + '</button>'; }).join('') + '</div>';
        if(!ed && A.length) h += '<h4>يحجزلو ماكلة؟</h4><div class="c">' + A.map(function(m){ return '<label class="r" style="cursor:pointer"><input type="checkbox"' + (F.ml[m[0]] ? ' checked' : '') + ' onchange="DHF.m(\'' + m[0] + '\',this.checked)"><div><b>' + m[1] + '</b>' + (menu(F.d, m[0]) ? '<small>' + esc(menu(F.d, m[0])) + '</small>' : '') + '</div>' + M(b.num(b.S()[m[2]])) + '</label>'; }).join('') + '</div>';
        h += inp('al', 'حساسية ولّا حاجة ما ياكلهاش', 'فارغ = ما عندوش. الطبخ يشوفها', ' maxlength="100"') + inp('nt', 'ملاحظة للأنيسة (اختياري)', 'حاجة مهمّة', ' maxlength="200"');
        if(!ed) h += '<div class="c" style="padding:7px 15px"><div class="dln"><span>حضور السبت</span>' + M(price()) + '</div>' + A.filter(function(m){ return F.ml[m[0]]; }).map(function(m){ return '<div class="dln"><span>' + m[1] + '</span>' + M(b.num(b.S()[m[2]])) + '</div>'; }).join('') + '<div class="dln tt"><span>المجموع</span>' + M(tot()) + '</div></div>';
        return { t:ed ? 'بدّل المعلومات' : 'سجّل طفل ضيف', s:dl(F.d), h:h, f:ed ? B('سجّل التبديل', 'DHF.edGo()', '', 'check') : B('راجع التسجيل', 'DHF.rev()', '', 'check') };
    }
    /* ضيف جا قبل: ضغطة تعمّر المعلومات */
    function oldH(){
        if(!admin() || F.id || String(F.nm).trim().length < 2) return ''; var z = nrm(F.nm), s = {}, L = vals().sort(function(a, c){ return c.ts - a.ts; }).filter(function(g){ var k = nrm(g.nm) + g.ph; if(nrm(g.nm).indexOf(z) === -1 || s[k]) return false; s[k] = 1; return !(g.nm === F.nm && g.ph === F.ph); }).slice(0, 3);
        return L.length ? '<div class="dch">' + L.map(function(g){ return '<button type="button" onclick="DHF.same(' + q(g.id) + ')">جا قبل: ' + esc(g.nm) + '</button>'; }).join('') + '</div>' : '';
    }
    function nrm(x){ return String(x || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase(); }
    function dig(x){ return String(x || '').replace(/[٠-٩]/g, function(c){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/\D/g, '').replace(/^(00)?216(?=\d{8}$)/, ''); }
    function hash(s){ var a = 2166136261, c = 5381; for(var i = 0; i < s.length; i++){ a = Math.imul(a ^ s.charCodeAt(i), 16777619) >>> 0; c = (Math.imul(c, 33) + s.charCodeAt(i)) >>> 0; } return (a.toString(36) + c.toString(36)).slice(0, 10); }
    function chk(){
        F.nm = String(F.nm).replace(/\s+/g, ' ').trim(); F.gd = String(F.gd).replace(/\s+/g, ' ').trim();
        return F.nm.length < 3 ? 'اكتب إسم الطفل ولقبو' : F.gd.length < 3 ? 'اكتب إسم الوليّ' : dig(F.ph).length !== 8 ? 'تليفون الوليّ لازم 8 أرقام' : !/^\d\d:\d\d$/.test(F.from) || !/^\d\d:\d\d$/.test(F.to) || F.from >= F.to ? 'راجع الوقت: من ولـ' : F.from < (b.S().satFrom || '07:00') || F.to > (b.S().satTo || '14:00') ? 'السبت الروضة محلولة من ' + (b.S().satFrom || '07:00') + ' لـ ' + (b.S().satTo || '14:00') : '';
    }
    function rev(){
        var a = document.activeElement; if(a && a.blur) a.blur(); var e = chk(); if(e) return b.toast(e, 1); if(sats().indexOf(F.d) === -1) return b.toast('السبت هذا فات أجلو', 1);
        var A = mAv(F.d).filter(function(m){ return F.ml[m[0]]; }); S0 = { id:'dhf_' + F.d.replace(/-/g, '') + '_' + hash(nrm(F.nm) + '|' + dig(F.ph)), t:tot(), A:A };
        var sm = b.STU().filter(function(s){ return s && !s.archived && nrm(s.name) === nrm(F.nm); })[0];
        b.sheet('<h3>نسجّلو ' + esc(F.nm) + '؟</h3><div class="sub">' + dl(F.d) + '، من ' + bd(F.from) + ' لـ ' + bd(F.to) + '. الوليّ: ' + esc(F.gd) + '، <bdi dir="ltr">' + dig(F.ph) + '</bdi></div>' + (String(F.al).trim() ? '<div class="w x"><b>حساسية:</b> ' + esc(F.al) + '</div>' : '') + (sm ? '<div class="w o">فمّا طفل مرسّم بنفس الإسم. كان هو، احجزلو من السبت العادي.</div>' : '') + '<div class="c" style="padding:7px 15px"><div class="dln"><span>حضور السبت</span>' + M(price()) + '</div>' + A.map(function(m){ return '<div class="dln"><span>' + m[1] + '</span>' + M(b.num(b.S()[m[2]])) + '</div>'; }).join('') + '<div class="dln tt"><span>يخلّص</span>' + M(S0.t) + '</div></div><div class="one">' + B('نعم، سجّل', 'DHF.go()', '', 'check') + B('رجوع', 'bbX()', 'l') + '</div>');
    }
    function go(){
        if(BUSY || !S0 || !F) return; if(!b.net()) return b.toast('لا يمكن الحجز لعدم توفر ربط انترنيت في الوقت الحالي', 1);
        BUSY = 1; var s = S0, f = Object.assign({}, F), bt = document.querySelector('#bbS button'); if(bt){ bt.disabled = true; bt.textContent = 'نسجّلو في السيرفر…'; }
        lim(Promise.all([get(T + '_dhayf/' + s.id), get(P + 'settings/satPrice')].concat(s.A.map(function(m){ return get(P + 'settings/' + m[2]); }))), 9000).then(function(r){
            if(r[0] && !r[0].x) throw new Error('dup'); if(r[0] && !admin()) throw new Error('was'); var pr = b.num(r[1]); if(!(pr > 0)) throw new Error('price');
            if(pr !== price() || s.A.some(function(m, i){ return b.num(r[2 + i]) !== b.num(b.S()[m[2]]); })) throw new Error('chg');
            var u = {}, nm = f.nm + ' (ضيف)', t = Math.round(now()), mk = f.d.slice(0, 7), ref = 'ض-' + String(parseInt(s.id.split('_')[2].slice(0, 7), 36) % 9000 + 1000), by = b.who();
            var g = { nm:f.nm, gd:f.gd, ph:dig(f.ph), d:f.d, from:f.from, to:f.to, pr:pr, ref:ref, by:by, uid:b.uid(), ts:SV.TIMESTAMP, dl:t + 25000 }; if(f.cls) g.cls = f.cls; var al = String(f.al).trim().slice(0, 100); if(al) g.al = al; if(String(f.nt).trim()) g.nt = String(f.nt).trim().slice(0, 200);
            u[T + '_dhayf/' + s.id] = g;
            u[P + 'satBookings/' + f.d + '/' + s.id] = { childId:s.id, childName:nm, cls:'طفل ضيف' + (f.cls ? '، ' + b.nick(f.cls) : ''), familyId:'', date:f.d, price:pr, payMode:'day', by:by, channel:'guest', guest:1, ref:ref, ts:t, status:'confirmed', decidedAt:t };
            u[P + 'extras/' + s.id + '/' + mk + '/sat_' + f.d] = { type:'saturday', label:'حضور سبت — ' + dl(f.d).replace('اليوم، ', ''), amount:pr, date:f.d, payMode:'day', paid:false, ts:t, guest:1, childName:nm };
            s.A.forEach(function(m, i){ u[P + 'mealOrders/' + f.d + '/' + s.id + '/' + m[0]] = { status:'confirmed', meal:m[0], date:f.d, childName:nm, familyId:'', cls:'طفل ضيف', price:b.num(r[2 + i]), ts:t, requestedAt:t, by:by, channel:'phone', guest:1, ref:ref }; if(al) u[P + 'mealOrders/' + f.d + '/' + s.id + '/' + m[0]].al = al; });
            return lim(db.ref().update(u), 12000).then(function(){ G = G || {}; G[s.id] = G[s.id] || Object.assign({}, g, { ts:t }); });
        }).then(function(){
            BUSY = 0; S0 = null; F = null; window.bbX(); if(!admin()) db.ref(P + 'adminNotifs').push({ type:'sat', title:'👋 طفل ضيف للسبت', body:f.nm + '، ' + dl(f.d) + '. سجّلتو ' + b.who(), ts:Date.now(), seen:false }).catch(function(){});
            b.page(pHome); b.toast('تسجّل ' + f.nm); op(s.id, 1);
        }, function(e){
            BUSY = 0; window.bbX(); b.draw(); var m = String((e && (e.code || e.message)) || '');
            if(m === 'dup'){ b.page(pHome); F = null; b.toast('الضيف هذا مسجّل قبل في نفس السبت', 1); return op(s.id); }
            b.toast(m === 'was' ? 'الضيف هذا تلغى قبل في نفس السبت. الإدارة برك تنجّم ترجّعو' : m === 'price' ? 'سوم السبت موش مكتوب. كلّم الإدارة' : m === 'chg' ? 'السوم تبدّل توّا. راجع من جديد' : m === 'net' || /offline|network|disconnect/i.test(m) ? 'السيرفر ما جاوبش. عاود: كان تسجّل، نقولولك' : /permission/i.test(m) ? 'ما تسجّلش: الصلاحية ولّا السوم تبدّل. كلّم الإدارة' : 'ما تسجّلش. عاود', 1);
        });
    }

    /* ══ بطاقة الضيف ══ */
    function op(id, nw){
        bind(); css(); if(!G) return setTimeout(function(){ op(id, nw); }, 400); if(!G[id]) return b.toast('ما لقيناهش', 1); var g = Object.assign({ id:id }, G[id]); live(g); OPN = id; NW = nw; var z0 = LX[id], rd = !z0 || (z0.x && z0.m), a = acc(g), A = g.att || {}, m = mealsOf(g), c = can(), td = g.d === b.today() && !g.x, h;
        h = '<h3>' + esc(g.nm) + '</h3><div class="sub">طفل ضيف، ' + bd(g.ref) + '. ' + dl(g.d) + '، من ' + bd(g.from) + ' لـ ' + bd(g.to) + (g.cls ? '، ' + esc(b.nick(g.cls)) : '') + '</div>';
        if(nw) h += '<div class="w g">تسجّل في السيرفر. مكانو محجوز.</div>';
        if(g.x) h += '<div class="w x">تلغى: ' + esc(g.x.w || '') + '. ' + esc(g.x.by || '') + '</div>';
        if(g.al) h += '<div class="w x"><b>حساسية:</b> ' + esc(g.al) + '</div>';
        if(g.nt) h += '<div class="w o">' + esc(g.nt) + '</div>';
        h += '<div class="c">' + row('user-round', '', 'الوليّ: ' + esc(g.gd), '<bdi dir="ltr">' + esc(g.ph) + '</bdi>', '') + row('utensils', '', !rd ? 'لحظة…' : m.length ? m.map(function(z){ return z[1]; }).join(' و') : 'ما عندوش ماكلة محجوزة', !rd || m.length ? '' : 'يجيب ماكلتو معاه', '') + (c && rd ? row('wallet', a.due > 0 ? 'o' : 'g', a.due > 0 ? (a.paid > 0 ? 'باقي عليه ' : 'عليه ') + b.f1(a.due) + ' د.ت' : a.paid > 0 ? 'خالص' : 'ما عليه شي', a.paid > 0 ? 'خلّص ' + b.f1(a.paid) + ' د.ت' : 'مازال ما خلّص شي', '') : '')
            + (A.in ? row('door-open', 'g', 'دخل ' + b.HM(A.in.t), 'سجّلها ' + esc(A.in.by), '') : '') + (A.out ? row('check-check', 'g', 'خرج ' + b.HM(A.out.t), 'خذاه ' + esc(A.out.who) + '. سجّلها ' + esc(A.out.by), '') : '') + '</div><div class="one">';
        if(td && !A.in) h += B('دخل للروضة', 'DHF.in(' + q(id) + ')', 'gg', 'door-open'); else if(td && !A.out) h += B('خرج مع الوليّ', 'DHF.out(' + q(id) + ')', 'gg', 'check');
        if(admin() && td && A.in && !A.out) h += B('غلطة؟ نحّي الدخول', 'DHF.un(' + q(id) + ')', 'l', 'undo-2');
        if(c && !g.x && a.due > 0) h += B((admin() ? 'خلّص ' : 'اقبض ') + b.f1(a.due) + ' د.ت', 'bbX();DHF.pay(' + q(id) + ')', td && !A.in ? 'l' : '', 'wallet');
        if(admin() || td) h += '<a class="dtl" href="tel:' + esc(g.ph) + '">' + b.svg('phone', 20) + 'اطلب الوليّ</a>';
        if(admin()){ h += '<div id="dfRc"></div>'; if(!g.x) h += '<div class="two" style="margin:0">' + B('بدّل', 'DHF.ed(' + q(id) + ')', 'l', 'pencil') + B('رسّمو', 'DHF.reg(' + q(id) + ')', 'l', 'plus') + '</div>'; }
        if(c && !g.x && (admin() || g.uid === b.uid()) && !A.in) h += B('ألغي التسجيل', 'DHF.cx(' + q(id) + ')', 'l', 'trash-2');
        h += '</div>'; var o0 = E('bbS'), in0 = o0 && o0.firstChild; if(in0 && in0.getAttribute('data-df') === id) in0.innerHTML = h; else { b.sheet(h); E('bbS').firstChild.setAttribute('data-df', id); }
        if(admin()) get(P + 'payLog/' + id).then(function(v){ var e = E('dfRc'); if(!e || !v) return; e.innerHTML = '<div class="c" style="margin:0">' + Object.keys(v).sort().map(function(k){ var L = v[k]; return row('printer', '', 'وصل ' + esc(L.recNo) + '، ' + b.f1(L.amount) + ' د.ت', esc(L.how) + '، قبضها ' + esc(L.by) + '. اضغط تطبع نسخة', '', 'rcpPrint(' + q(id) + ',' + q(k) + ',1)'); }).join('') + '</div>'; }).catch(function(){});
    }
    /* ── الدخول والخروج: تتسجّل كان السيرفر أكّد ── */
    function att(id, k, v){
        if(BUSY) return; if(!b.net()) return b.toast('ما فماش أنترنت: ما يتسجّلش', 1); BUSY = 1; var g = G[id], u = {}; u[T + '_dhayf/' + id + '/att/' + k] = Object.assign({ t:SV.TIMESTAMP, by:b.who(), uid:b.uid() }, v);
        if(k === 'in'){ u[P + 'satBookings/' + g.d + '/' + id + '/decided'] = 'came'; u[P + 'satBookings/' + g.d + '/' + id + '/decidedAt'] = Math.round(now()); }
        lim(db.ref().update(u), 10000).then(function(){ BUSY = 0; b.toast(k === 'in' ? 'دخل ' + b.first(g.nm) : 'خرج ' + b.first(g.nm)); window.bbX(); b.draw(); re(); }, function(e){ BUSY = 0; if(e && e.message === 'net') return b.toast('السيرفر ما جاوبش. ثبّت قبل ما تعاود', 1); b.err(e); });
    }
    function un(id){ if(BUSY || !admin() || !b.net()) return; var g = G[id], u = {}; u[T + '_dhayf/' + id + '/att'] = null; u[P + 'satBookings/' + g.d + '/' + id + '/decided'] = null; u[T + '_dhayf/' + id + '/log/' + db.ref(T).push().key] = { t:SV.TIMESTAMP, by:b.who(), a:'نحّى الدخول', o:JSON.stringify(g.att || {}).slice(0, 300) }; BUSY = 1; lim(db.ref().update(u), 10000).then(function(){ BUSY = 0; op(id); }, function(e){ BUSY = 0; b.err(e); }); }
    function out(id){ var g = G[id]; b.sheet('<h3>شكون خذا ' + esc(b.first(g.nm)) + '؟</h3><div class="sub">تثبّت من الهويّة قبل ما تسلّمو.</div><div class="one">' + B(esc(g.gd) + ' (الوليّ)', 'DHF.outGo(' + q(id) + ',1)', 'gg', 'check') + '</div><div class="w o">شخص آخر؟ اطلب الوليّ على <bdi dir="ltr">' + esc(g.ph) + '</bdi> وخوذ موافقتو قبل.</div><input id="dfWho" maxlength="60" placeholder="إسم الشخص الآخر" autocomplete="off"><div class="one">' + B('الوليّ وافق، خذاه هو', 'DHF.outGo(' + q(id) + ',0)', 'l') + '</div>'); }
    function outGo(id, g){ var w = g ? G[id].gd : String((E('dfWho') || {}).value || '').trim(); if(w.length < 3) return b.toast('اكتب إسم اللي خذاه', 1); att(id, 'out', { who:w.slice(0, 60) }); }

    /* ── الخلاص: نفس القبض، نفس الكاسة ونفس الوصل ── */
    function pay(id){ window.qabdNeed(function(){ window.QBU.kid(id); }); }

    /* ── تبديل المعلومات (الإدارة) ── */
    function ed(id){ var g = G[id]; if(!g || !admin()) return; window.bbX(); F = { id:id, d:g.d, nm:g.nm, gd:g.gd, ph:g.ph, cls:g.cls || '', from:g.from, to:g.to, al:g.al || '', nt:g.nt || '', ml:{} }; b.page(pForm, back); }
    function edGo(){
        if(BUSY) return; var a = document.activeElement; if(a && a.blur) a.blur(); var e = chk(); if(e) return b.toast(e, 1); if(!b.net()) return b.toast('ما فماش أنترنت', 1); var g = G[F.id], id = F.id, u = {}, N = { nm:F.nm, gd:F.gd, ph:dig(F.ph), cls:F.cls || null, from:F.from, to:F.to, al:String(F.al).trim() || null, nt:String(F.nt).trim() || null }, C = [], L = { al:'الحساسية', nm:'الإسم', gd:'الوليّ', ph:'التليفون', cls:'القسم', from:'الوقت', to:'الوقت', nt:'الملاحظة' };
        Object.keys(N).forEach(function(k){ if((g[k] || null) !== N[k]){ u[T + '_dhayf/' + id + '/' + k] = N[k]; if(C.indexOf(L[k]) === -1) C.push(L[k]); } }); if(!C.length) return back();
        u[T + '_dhayf/' + id + '/log/' + db.ref(T).push().key] = { t:SV.TIMESTAMP, by:b.who(), a:'بدّل ' + C.join('، '), o:JSON.stringify({ nm:g.nm, gd:g.gd, ph:g.ph }).slice(0, 300) };
        var nm = N.nm + ' (ضيف)', s = P + 'satBookings/' + g.d + '/' + id; if((window._sat || {})[g.d] && window._sat[g.d][id]){ u[s + '/childName'] = nm; u[s + '/cls'] = 'طفل ضيف' + (N.cls ? '، ' + b.nick(N.cls) : ''); } if(ex(Object.assign({ id:id }, g))) u[P + 'extras/' + id + '/' + g.d.slice(0, 7) + '/sat_' + g.d + '/childName'] = nm; Object.keys(mo(Object.assign({ id:id }, g))).forEach(function(k){ u[P + 'mealOrders/' + g.d + '/' + id + '/' + k + '/childName'] = nm; u[P + 'mealOrders/' + g.d + '/' + id + '/' + k + '/al'] = N.al; });
        BUSY = 1; lim(db.ref().update(u), 10000).then(function(){ BUSY = 0; F = null; b.page(pHome); b.toast('تبدّلت'); }, function(e){ BUSY = 0; b.err(e); });
    }
    /* يولّي مرسّم: كان كي الإدارة تختار. تتحلّ ورقة الترسيم معمّرة، وما يتسجّل شي قبل ما تسجّلها إنت */
    function reg(id){
        var g = G[id]; if(!g || !admin() || !window.rdStartFromProspect) return; window.bbX(); b.shut(); var w = String(g.nm).split(' ');
        window.rdStartFromProspect(null, function(){ var set = function(i, v){ var e = E(i); if(e && v){ e.value = v; e.dispatchEvent(new Event('input', { bubbles:true })); e.dispatchEvent(new Event('change', { bubbles:true })); } }; DHF.fill.forEach(function(z){ set(z[0], { nm:g.nm, gd:g.gd, ph:g.ph, fn:w[0], ln:w.slice(1).join(' ') }[z[1]]); }); });
        b.toast('ورقة الترسيم فيها إسمو. كمّل الباقي وسجّل');
    }

    /* ── الإلغاء: بسبب. الفلوس اللي تخلّصت ما تتفسخش أبدا ── */
    var RS = ['الوليّ ألغى', 'مرض', 'غلطة في التسجيل', 'ما جاش'], CX = null;
    function cx(id){ var g = Object.assign({ id:id }, G[id]), a = acc(g); if(a.wait > 0) return b.toast('فمّا قبضة مازالت تدخل في الحساب. عاود بعد دقيقة', 1); if(a.paid > 0 && !admin()) return b.toast('خلّص قبل. الإلغاء والترجيع عند الإدارة', 1); CX = { id:id, w:RS[0], how:a.paid > 0 ? 'cash' : '', a:a }; cxD(); }
    function cxD(){
        var g = G[CX.id], a = CX.a; b.sheet('<h3>نلغيو تسجيل ' + esc(b.first(g.nm)) + '؟</h3><div class="sub">' + dl(g.d) + '. يقعد في «الملغيين»، وما يتفسخش من السجلّ.</div><div class="dfl">علاش؟</div><div class="dch">' + RS.map(function(r){ return '<button type="button" class="' + (CX.w === r ? 'on' : '') + '" onclick="DHF.cs(\'w\',' + q(r) + ')">' + r + '</button>'; }).join('') + '</div>'
            + (a.paid > 0 ? '<div class="dfl">خلّص ' + b.f1(a.paid) + ' د.ت. شنوّة تعمل فيهم؟</div><div class="dch"><button type="button" class="' + (CX.how === 'cash' ? 'on' : '') + '" onclick="DHF.cs(\'how\',\'cash\')">رجّعتهم للوليّ</button><button type="button" class="' + (CX.how === 'keep' ? 'on' : '') + '" onclick="DHF.cs(\'how\',\'keep\')">يقعدو للروضة</button></div><div class="sub">الخلاص يقعد مسجّل بوصلو.' + (CX.how === 'cash' ? ' والترجيع يتسجّل في المصاريف.' : '') + '</div>' : '')
            + '<div class="one">' + B('ألغي التسجيل', 'DHF.cxGo()', 'rr', 'trash-2') + B('رجوع', 'bbX()', 'l') + '</div>');
    }
    function cxGo(){
        if(!CX || BUSY) return; if(!b.net()) return b.toast('ما فماش أنترنت', 1); BUSY = 1; var c = CX, id = c.id, g = Object.assign({ id:id }, G[id]), mk = g.d.slice(0, 7), xp = P + 'extras/' + id + '/' + mk + '/sat_' + g.d, mp = P + 'mealOrders/' + g.d + '/' + id;
        lim(Promise.all([get(xp), get(mp), get(P + 'payLog/' + id).catch(function(){ return null; }), admin() ? get(T + '_qabdK/' + id + '/p') : null]), 9000).then(function(r){
            var x = r[0], o = r[1] || {}, u = {}, n = Math.round(now()), nm = g.nm + ' (ضيف)', sp = x ? (x.paid ? b.num(x.priceFull != null ? x.priceFull : x.amount) : b.num(x.partPaid)) : 0, mp0 = 0; if(r[3]) throw new Error('wait');
            u[P + 'satBookings/' + g.d + '/' + id] = null; u[T + '_dhayf/' + id + '/x'] = { w:c.w, by:b.who(), uid:b.uid(), ts:SV.TIMESTAMP };
            if(x && sp > 0){ u[xp + '/cancelled'] = true; u[xp + '/cancelReason'] = c.w; u[xp + '/label'] = (c.how === 'cash' ? '↩️ ترجّع — ' : '🗑️ تلغى (خالص) — ') + (x.label || ''); } else if(x) u[xp] = null;
            Object.keys(o).forEach(function(k){ var y = o[k], pd = y.settled ? b.num(y.priceFull != null ? y.priceFull : y.price) : b.num(y.partPaid), z = mp + '/' + k; if(!pd){ u[z] = null; return; } mp0 = r3(mp0 + pd); u[z + '/status'] = 'cancelled'; u[z + '/cancelledAt'] = n; u[z + '/cxBy'] = 'admin'; u[z + '/cxDec'] = c.how; u[z + '/cxDecAt'] = n; u[z + '/cxDecBy'] = b.who(); });
            if((sp > 0 || mp0 > 0) && (!admin() || !c.how)) throw new Error('paid');
            if(c.how === 'cash'){ var e = function(i, a, d, t, s){ u[P + 'expenses/' + i] = { id:i, desc:d + ' — ' + nm + ' (' + g.d + ')', amount:a, category:'ترجيع للأولياء', catKey:'refund', subType:t, date:b.today(), party:nm, note:c.w, src:s, timestamp:n }; }; if(sp > 0) e('fm_sat_' + n, sp, 'ترجيع حجز السبت', 'ترجيع حجز السبت', 'satRefund'); if(mp0 > 0) e('fm_mealref_' + n, mp0, 'ترجيع وجبة', 'ترجيع وجبة', 'mealRefund'); }
            if(admin()) u[P + 'satLog/' + db.ref(P + 'satLog').push().key] = { action:'cancel', iso:g.d, cid:id, name:nm, reason:c.w, amount:r3(sp + mp0) || g.pr, paid:sp + mp0 > 0, refund:c.how === 'cash', by:b.who(), at:n };
            return lim(db.ref().update(u), 12000);
        }).then(function(){ BUSY = 0; CX = null; window.bbX(); b.draw(); b.toast('تلغى التسجيل'); }, function(e){ BUSY = 0; var m = String((e && (e.code || e.message)) || ''); b.toast(m === 'paid' ? 'فمّا خلاص مسجّل. الإلغاء والترجيع عند الإدارة' : m === 'wait' ? 'فمّا قبضة مازالت تدخل في الحساب. عاود بعد دقيقة' : m === 'net' ? 'السيرفر ما جاوبش. ثبّت قبل ما تعاود' : 'ما تلغاش. عاود', 1); });
    }

    function pDay(){
        css(); var d = new Date(), w = d.getDay(); if(w !== 6) d.setDate(d.getDate() + (6 - w)); var i = b.iso(d), L = vals().filter(function(g){ return g.d === i && !g.x; }).sort(function(a, c){ return String(a.nm).localeCompare(String(c.nm), 'ar'); });
        if(!G || !OKR) return { t:'أطفال ضيوف', s:dl(i), h:b.empty('لحظة…') };
        return { t:'أطفال ضيوف', s:dl(i), h:L.length ? '<div class="c">' + L.map(function(g){ var A = g.att || {}; return row('user-round', 'p', esc(g.nm), sub(g), A.out ? K('خرج', 'n') : A.in ? K('حاضر', 'g') : w === 6 ? K('مازال', 'o') : '', 'DHF.op(' + q(g.id) + ')'); }).join('') + '</div>' + (w === 6 ? '<div class="sub">اضغط على الإسم باش تسجّل دخولو ولّا خروجو.</div>' : '') : b.empty('ما فمّا حتّى ضيف.') };
    }

    /* ══ شاشة «أطفال السبت» عند الأنيسات: الضيوف وحدهم ══ */
    function satH(iso){
        bind(); var L = vals().filter(function(g){ return g.d === iso && !g.x; }).sort(function(a, c){ return String(a.nm).localeCompare(String(c.nm), 'ar'); }); if(!L.length) return '';
        return '<div style="background:#fff;border-radius:16px;margin:12px;padding:13px 15px;box-shadow:0 3px 12px rgba(0,0,0,.05);"><b style="color:#ab3a86;font-size:15px;">أطفال ضيوف (' + L.length + ')</b>' + L.map(function(g){ var A = g.att || {}, m = mealsOf(g); return '<div role="button" onclick="dhfGo(' + q(g.id) + ')" style="display:flex;align-items:center;gap:9px;min-height:52px;border-top:1px solid #f3eaf2;cursor:pointer;"><div style="flex:1;"><b style="font-size:14.5px;">' + esc(g.nm) + '</b><div style="font-size:12.5px;color:#777;">' + bd(g.ref) + '، من ' + bd(g.from) + ' لـ ' + bd(g.to) + (m.length ? '، ' + m.map(function(z){ return z[1]; }).join(' و') : '') + '</div></div><span style="font-size:12.5px;font-weight:900;color:' + (A.out ? '#888' : A.in ? '#0f7d5c' : '#a85605') + ';">' + (A.out ? 'خرج ' + b.HM(A.out.t) : A.in ? 'حاضر' : 'مازال ما جاش') + '</span></div>'; }).join('') + '</div>';
    }

    window.DHF = { day:function(){ bind(); b.page(pDay); }, open:open, op:op, kid:kid, bind:bind, can:can, list:function(){ return vals().filter(function(g){ return !g.x && g.d >= addD(b.today(), -1); }); }, acc:acc, sub:sub, satH:satH, add:add, rev:rev, go:go, in:function(i){ att(i, 'in'); }, out:out, un:un, outGo:outGo, pay:pay, ed:ed, edGo:edGo, reg:reg, cx:cx, cxGo:cxGo, cs:function(k, v){ CX[k] = v; cxD(); }, fill:[['cName','nm'],['fName','gd'],['fPhone','ph']],
        vw:function(v){ VW = v; b.draw(); }, f:function(k, v, d){ if(!F) return; F[k] = k === 'cls' && F.cls === v ? '' : v; if(k === 'nm'){ var o = E('dfOld'); if(o) o.innerHTML = oldH(); } if(d) b.draw(); }, m:function(k, v){ F.ml[k] = v; b.draw(); }, same:function(i){ var g = G[i]; F.nm = g.nm; F.gd = g.gd; F.ph = g.ph; F.nt = g.nt || ''; F.al = g.al || ''; F.cls = g.cls || ''; b.draw(); },
        pr:function(){ b.shut(); if(window.openSatAdmin) window.openSatAdmin(); if(window.satSettings) window.satSettings(); },
        ml:function(){ var v = !b.S().mealSatOn; b.sheet('<h3>' + (v ? 'نحلّو وجبات السبت؟' : 'نسكّرو وجبات السبت؟') + '</h3><div class="sub">' + (v ? 'تتحلّ للأطفال الكلّ، موش للضيوف برك: الأولياء زادة ينجّمو يحجزو نهار السبت.' : 'حتّى وليّ ولّا ضيف ما عاد يحجز ماكلة السبت. الحجوزات المؤكّدة يقعدو.') + '</div><div class="one">' + B(v ? 'نعم، حلّها' : 'نعم، سكّرها', 'DHF.mlGo(' + v + ')', '', 'check') + B('رجوع', 'bbX()', 'l') + '</div>'); },
        mlGo:function(v){ window.bbX(); if(!b.net()) return b.toast('ما فماش أنترنت', 1); if(window.mpSat){ window.mpSat(!!v); setTimeout(b.draw, 1200); return; } db.ref(P + 'settings/mealSatOn').set(!!v).then(function(){ b.S().mealSatOn = !!v; b.draw(); }).catch(b.err); }, sm:function(){ var v = !b.S().dhayfSame; db.ref(P + 'settings/dhayfSame').set(v || null).then(function(){ b.S().dhayfSame = v; b.draw(); }).catch(b.err); } };
})();
