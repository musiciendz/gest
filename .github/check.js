// فحص الأمان قبل كل deploy: الملف كامل + كل السكريبتات سليمة
const fs = require('fs');
let bad = 0;
for (const f of ['index.html', 'tv.html', 'jisr.html']) {
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  const lines = h.split('\n').length;
  if (!/<\/html>\s*$/i.test(h)) { console.log(`❌ ${f}: الملف مقصوص (ما يوفاش بـ</html>)`); bad++; }
  if (f === 'index.html' && lines < 90000) { console.log(`❌ ${f}: ${lines} سطر برك — ناقص`); bad++; }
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
// 🛡️ ما ينقص شي من القديم: كل وظيفة / شاشة / زرّ كان موجود لازم يقعد موجود.
// كي ننحّيو حاجة بالقصد: نزيدو اسمها في .github/removed.txt. كي نزيدو جديد: node .github/check.js --save
const names = (h) => {
  const S = new Set(), add = (re, k) => { let m; while ((m = re.exec(h))) S.add(k + m[1]); };
  add(/\bwindow\.([A-Za-z_$][\w$]*)\s*=(?!=)/g, 'w:');
  add(/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g, 'f:');
  add(/\bid=\\?["']([A-Za-z_][\w-]*)\\?["']/g, 'i:');
  add(/\.id\s*=\s*['"]([A-Za-z_][\w-]*)['"]/g, 'i:');
  return S;
};
const MF = '.github/manifest.json', RM = '.github/removed.txt';
if (fs.existsSync('index.html')) {
  const now = names(fs.readFileSync('index.html', 'utf8'));
  const old = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF, 'utf8')) : [];
  const ok = new Set(fs.existsSync(RM) ? fs.readFileSync(RM, 'utf8').split('\n').map((x) => x.split('#')[0].trim()).filter(Boolean) : []);
  const miss = old.filter((x) => !now.has(x) && !ok.has(x));
  if (miss.length) { console.log(`❌ نقصو ${miss.length} حاجات من القديم: ${miss.slice(0, 40).join('، ')}`); bad++; }
  else console.log(`✓ ما نقص شي من القديم (${old.length} وظيفة و شاشة) • جديد: ${[...now].filter((x) => !old.includes(x)).length}`);
  if (process.argv.includes('--save') && !miss.length) { fs.writeFileSync(MF, JSON.stringify([...now].sort())); console.log(`💾 تسجّلو ${now.size}`); }
}
// 🎉 ملفّ المناسبات: سليم، و رقمو في الصفحة هو رقم الملفّ (باش التليفون ما يقعدش على القديم)
if (fs.existsSync('occ/munasabat.js')) {
  const m = fs.readFileSync('occ/munasabat.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/munasabat\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/munasabat.js: ' + e.message); bad++; }
  if (n.length < 2 || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ المناسبات في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/munasabat.js سليم (' + v + ')');
}
// 🎨 شكل الإدارة: سليم، و رقمو في الصفحة هو رقم الملفّ
if (fs.existsSync('occ/idara.js')) {
  const m = fs.readFileSync('occ/idara.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/idara\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/idara.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ الشكل في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/idara.js سليم (' + v + ')');
}
if (fs.existsSync('occ/ahl.js')) {
  const m = fs.readFileSync('occ/ahl.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/ahl\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/ahl.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ شكل الوليّ والأنيسات في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/ahl.js سليم (' + v + ')');
}
if (fs.existsSync('occ/fariq.js')) {
  const m = fs.readFileSync('occ/fariq.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/fariq\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/fariq.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ الفريق والسبت في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/fariq.js سليم (' + v + ')');
}
if (fs.existsSync('occ/tilfaz.js')) {
  const m = fs.readFileSync('occ/tilfaz.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/tilfaz\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/tilfaz.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ التلفاز في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/tilfaz.js سليم (' + v + ')');
}
if (fs.existsSync('occ/qabd.js')) {
  const m = fs.readFileSync('occ/qabd.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/qabd\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/qabd.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ القبض في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/qabd.js سليم (' + v + ')');
}
if (fs.existsSync('occ/dhayf.js')) {
  const m = fs.readFileSync('occ/dhayf.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/dhayf\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/dhayf.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ الطفل الضيف في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/dhayf.js سليم (' + v + ')');
}
if (fs.existsSync('occ/sijil.js')) {
  const m = fs.readFileSync('occ/sijil.js', 'utf8'), v = require('crypto').createHash('md5').update(m).digest('hex').slice(0, 8), n = (fs.readFileSync('index.html', 'utf8').match(/sijil\.js\?v=([0-9a-f]{8})/g) || []);
  try { new Function(m); } catch (e) { console.log('❌ occ/sijil.js: ' + e.message); bad++; }
  if (!n.length || n.some((x) => !x.endsWith(v))) { console.log('❌ رقم ملفّ سجلّ القبض في الصفحة غالط (لازم ' + v + ')'); bad++; } else console.log('✓ occ/sijil.js سليم (' + v + ')');
}
// 🏠 رئيسية الوليّ: كلّ كارت لازم عندو بلاصة في القائمة الثابتة (PHORD في index.html). كارت جديد بلا بلاصة = النشر يوقف.
if (fs.existsSync('index.html')) {
  const H = fs.readFileSync('index.html', 'utf8'), om = H.match(/var PHORD = \[([\s\S]*?)\];/), O = om ? (om[1].match(/'(\w+)'/g) || []).map((x) => x.slice(1, -1)) : [];
  // موش كروت رئيسية: داخل صفحة أخرى، ولّا قطعة ثابتة من الهيكل
  const NO = new Set(['payFinB', 'pPassBtn', 'parTeamRow', 'lv2InIds', 'tahNavB']), seen = new Map();
  for (const f of ['index.html', ...(fs.existsSync('occ') ? fs.readdirSync('occ').filter((x) => x.endsWith('.js')).map((x) => 'occ/' + x) : [])]) {
    const L = fs.readFileSync(f, 'utf8').split('\n').map((x) => x.slice(0, 4000));
    L.forEach((l, i) => {
      if (!/insertBefore\(|insertAdjacentHTML\('afterbegin'|inject\(/.test(l)) return;
      const near = L.slice(Math.max(0, i - 40), i + 1), app = (near.join('\n').match(/(?:E|getElementById)\('(\w+App)'\)/g) || []).pop();
      if (!app || !app.includes("'parentApp'")) return;
      const add = (id) => { if (id && !seen.has(id)) seen.set(id, f + ':' + (i + 1)); };
      for (const x of l.matchAll(/inject\((?:app|a|[^,()]*\?\s*app\s*:\s*null),\s*'(\w+)'/g)) add(x[1]);
      if (/insertAdjacentHTML\('afterbegin'/.test(l)) { const x = L.slice(Math.max(0, i - 16), i + 1).join('\n').match(/html\s*=\s*'<div id="(\w+)"/g); if (x) add(x.pop().match(/id="(\w+)"/)[1]); }
      for (const x of l.matchAll(/insertBefore\((\w+),\s*([^;]{1,60}?)\)/g)) {
        if (!/^(grid|g|ref|top|a|head\.nextSibling|line\.nextSibling|app\.firstChild|[^,]*nextSibling)$/.test(x[2].trim())) continue;
        const y = L.slice(Math.max(0, i - 30), i + 1).join('\n').match(new RegExp('\\b' + x[1] + "\\.id\\s*=\\s*'(\\w+)'", 'g')); if (y) add(y.pop().match(/'(\w+)'/)[1]);
      }
    });
  }
  const miss = [...seen].filter(([id]) => !O.includes(id) && !NO.has(id));
  if (!O.length) { console.log('❌ القائمة الثابتة متاع رئيسية الوليّ (PHORD) ما عادش موجودة'); bad++; }
  else if (new Set(O).size !== O.length) { console.log('❌ كارت مكرّر في القائمة الثابتة متاع رئيسية الوليّ'); bad++; }
  else if (miss.length) { console.log('❌ كروت في رئيسية الوليّ بلا بلاصة في القائمة الثابتة: ' + miss.map(([a, b]) => a + ' (' + b + ')').join('، ') + ' ← زيدهم في PHORD'); bad++; }
  else console.log('✓ رئيسية الوليّ: ' + O.length + ' كارت كلّ واحد ببلاصتو (تلقاو ' + [...seen.keys()].filter((x) => O.includes(x)).length + ' في الكود)');
  if (/phTogB|phTodayAll'\)\s*===/.test(H)) { console.log('❌ «عرض الكلّ» رجع لرئيسية الوليّ: الكروت ما لازمهاش تتخبّى'); bad++; }
  if (process.env.HOME_DBG) console.log('ما تلقاوش بالفحص:', O.filter((x) => !seen.has(x)).join(' '));
}
if (bad) { console.log('⛔ الـdeploy توقّف باش ما يفسدش الموقع'); process.exit(1); }
