// ⚡ السرعة: وقت النشر برك، نقسمو index.html (9 MB) لملفّات صغار يقعدو محفوظين في التليفون.
// المصدر يقعد ملفّ واحد index.html كيف ما هو. كان أيّ تثبّت ما نجحش: ننشرو الملفّ الأصلي كيف ما هو (بلا تقسيم).
// التشغيل: node .github/split.js [المجلّد]   (يبدّل index.html في مجلّد النشر برك)
const fs = require('fs'), path = require('path'), cr = require('crypto');
const root = process.argv[2] || '.', file = path.join(root, 'index.html'), MIN = 20000;
const src = fs.readFileSync(file, 'utf8');
if (src.includes('__ptaMiss')) { console.log('✓ مقسوم من قبل'); process.exit(0); }
const md5 = (x) => cr.createHash('md5').update(x).digest('hex').slice(0, 12);
// نفس قراءة «✨ الجديد» اللي في التطبيقة (scan) — لازم تعطي نفس النتيجة بعد التقسيم
const R = () => [/\x3c!--\s*══\s*([^\n]{4,400}?)\s*══\s*-->/g, /\/\*\s*═══\s*([^\n]{4,300}?)\s*═══/g, /✨[ \t]*(للأولياء|للفريق|للإدارة)[ \t]*:[ \t]*([^\n<*]{3,220})/g];
const scan = (h) => R().map((re, i) => { const o = []; let m; while ((m = re.exec(h))) o.push(i === 2 ? m[1] + '|' + m[2].replace(/\s*-->\s*$/, '').trim() : m[1]); return o; });
const files = {};
const out = src.replace(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g, (all, at, code) => {
  if (/\btype\s*=/.test(at) || Buffer.byteLength(code) < MIN) return all;
  if (code.includes('if(window._lv2V6) return;')) return all;            // البثّ الصغير v8 يقرا نصّ v6 من الصفحة → يقعد داخلها
  if (code.includes('window.__paS = {')) return all;                      // شاشة البداية: لازم تبان قبل كلّ شي → تقعد داخل الصفحة
  const h = md5(code); files[h] = code;
  let notes = ''; const [, r2, r3] = R(); let m;
  while ((m = r2.exec(code))) notes += '/*═══ ' + m[1] + ' ═══*/\n';
  while ((m = r3.exec(code))) notes += '✨ ' + m[1] + ': ' + m[2].trim() + '\n';
  if (/--/.test(notes)) { delete files[h]; return all; }                   // «--» يفسد التعليق → نخلّيوه داخل الصفحة
  return (notes ? '<!--\n' + notes + '-->' : '') + '<script' + at + ' src="/js/' + h + '.js" onerror="__ptaMiss(this)"></script>';
});
// كان ملفّ ما وصلش (شبكة ضعيفة): نعاودوه في بلاصتو بنفس الترتيب، و كان ما نفعش نعاودو الصفحة (3 مرّات)
const guard = `<script>
window.__ptaMiss = function(s){
    for(var i = 0; i < 2; i++){ try{ var x = new XMLHttpRequest(); x.open('GET', s.src + '?r=' + Date.now() + i, false); x.send(); if(x.status === 200 && !/^\\s*</.test(x.responseText)){ var n = document.createElement('script'); n.text = x.responseText; document.head.appendChild(n); return; } }catch(e){} }
    if(window.__ptaMs) return; window.__ptaMs = 1; var k = 0; try{ k = +sessionStorage.getItem('ptaMiss') || 0; sessionStorage.setItem('ptaMiss', k + 1); }catch(e){}
    var d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Cairo,Tahoma,sans-serif;direction:rtl;text-align:center;padding:24px;color:#4a148c;';
    d.innerHTML = '<div style="font-size:46px;">📶</div><div style="font-weight:900;font-size:19px;margin:8px 0;">الشبكة ضعيفة</div><div style="font-size:15px;color:#555;">التطبيقة ما وصلتش كاملة</div><button type="button" onclick="location.reload()" style="margin-top:18px;background:#7b1fa2;color:#fff;border:0;border-radius:14px;padding:13px 26px;font-weight:900;font-size:16px;font-family:inherit;">عاود</button>';
    (document.body || document.documentElement).appendChild(d); if(k < 3) setTimeout(function(){ location.reload(); }, 4000);
};
window.addEventListener('load', function(){ if(!window.__ptaMs) try{ sessionStorage.removeItem('ptaMiss'); }catch(e){} });
</script>
`;
const ix = out.indexOf('<head>') + 6; const final = out.slice(0, ix) + '\n' + guard + out.slice(ix);
// ── التثبّت: نرجّعو كلّ ملفّ لبلاصتو → لازم نلقاو نفس الأصل بالحرف ──
const back = (out).replace(/(?:<!--\n(?:(?:\/\*═══|✨ )[^\n]*\n)+-->)?<script([^>]*) src="\/js\/([0-9a-f]{12})\.js" onerror="__ptaMiss\(this\)"><\/script>/g, (a, at, h) => '<script' + at + '>' + files[h] + '</script>');
const same = back === src, notesOk = JSON.stringify(scan(final).map((x) => x.sort())) === JSON.stringify(scan(src).map((x) => x.sort()));
const n = Object.keys(files).length;
if (!same || !notesOk || n < 20) { console.log(`⚠️ التقسيم ما تثبّتش (نفس الأصل: ${same}، الجديد: ${notesOk}، ملفّات: ${n}) → ننشرو الملفّ الأصلي كيف ما هو`); process.exit(0); }
fs.mkdirSync(path.join(root, 'js'), { recursive: true });
for (const h in files) fs.writeFileSync(path.join(root, 'js', h + '.js'), files[h]);
for (const h in files) if (md5(fs.readFileSync(path.join(root, 'js', h + '.js'), 'utf8')) !== h) { console.log('⚠️ ملفّ ما تكتبش مليح → ننشرو الأصلي'); process.exit(0); }
fs.writeFileSync(file, final);
console.log(`✓ تقسم: الصفحة ${(Buffer.byteLength(final) / 1e6).toFixed(2)} MB + ${n} ملفّ محفوظ — نفس الأصل بالحرف`);
