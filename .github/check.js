// فحص الأمان قبل كل deploy: الملف كامل + كل السكريبتات سليمة
const fs = require('fs');
let bad = 0;
for (const f of ['index.html', 'tv.html']) {
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  const lines = h.split('\n').length;
  if (!/<\/html>\s*$/i.test(h)) { console.log(`❌ ${f}: الملف مقصوص (ما يوفاش بـ</html>)`); bad++; }
  if (f === 'index.html' && lines < 100000) { console.log(`❌ ${f}: ${lines} سطر برك — ناقص`); bad++; }
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi; let m, n = 0, ok = 0;
  while ((m = re.exec(h))) {
    const attrs = m[1];
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const t = (attrs.match(/type\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    if (t && !/javascript|text\/babel/i.test(t)) continue;
    n++;
    try { new Function(m[2]); ok++; }
    catch (e) {
      const ln = h.slice(0, m.index).split('\n').length;
      console.log(`❌ ${f}: سكريبت في السطر ${ln}: ${e.message}`); bad++;
    }
  }
  console.log(`✓ ${f}: ${lines} سطر، ${ok}/${n} سكريبت سليم`);
}
if (bad) { console.log('⛔ الـdeploy توقّف باش ما يفسدش الموقع'); process.exit(1); }
