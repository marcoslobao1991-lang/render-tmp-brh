// 04/12/2026 · FÁBRICA: um curto "devagar, divide, acelera" (Short + Reels) do começo ao fim, sem mão.
// node curto.mjs <br|lt|tr> [--sem-postar] [--ig]   (--ig = posta também no Reels, na conta que estiver em ig.json)
// 04/12 noite: o Chromium da VPS NÃO toca H.264 → a cena vira WebM (VP9) só pra página; o áudio continua saindo do MP4 pelo ffmpeg.
// Marcos 04/12 noite: Shorts BR no canal Fluency Route (fr), 3 por dia por canal; Reels da Trick no @fluency.route 3 por dia.
// 1) próxima cena do banco ainda não usada no canal · 2) gera a página do modelo aprovado (curto-modelo.html = index.html da Trick;
// mesmas trocas do _gera.cjs pro Friends) · 3) grava quadro a quadro no Chromium (porta do _grava.mjs) · 4) confere
// 5) posta no YouTube Shorts do canal e, onde já há acesso, no Reels (BR = @fluencyroute; Trick e LATAM ainda sem acesso pela API)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const [m, ID] = process.argv.slice(2), SEM = true, F = process.cwd().replace(/\\/g, '/') + '/', PONTO = m === 'ar' || m === 'ja', dc = (x) => PONTO ? x : x.replace(/\./g, ',');
const log = (...x) => console.log(...x);
const CENAS = { fr4598: { ep: 'T1 E5', n: 167, p: { es: ['Esa no es la regla,', 'y tú lo sabes', 'muy bien.'], it: ['Non è questa la regola,', 'e lo sai', 'benissimo!'], fr: ["C'est pas la règle,", 'et tu le sais', 'très bien !'], tr: ['Kural bu değil', 've bunu sen de', 'biliyorsun!'], ar: ['هذي مو القاعدة،', 'وأنت تعرف', 'هالشي!'], ja: ['そんなルールじゃない、', '自分でも', 'わかってるでしょ！'] } },
  fr9620: { ep: 'T1 E24', n: 221, p: { es: ['Entonces, la única pregunta es:', '¿Te atraigo', 'a ti?'], it: ["Quindi l'unica domanda è:", 'sei attratta', 'da me?'], fr: ['Alors la seule question, c’est :', 'est-ce que je', 'te plais ?'], tr: ['Yani tek soru şu:', 'benden', 'hoşlanıyor musun?'], ar: ['يعني السؤال الوحيد هو:', 'هل أنت منجذبة', 'لي؟'], ja: ['つまり、問題はひとつだけ。', '僕に', '惹かれてる？'] } },
  fr4504: { ep: 'T1 E5', n: 73, p: { es: ['Es inteligente,', 'es sofisticado,', 'y tiene un trabajo de verdad.'], it: ['È intelligente,', 'è sofisticato,', 'e ha un lavoro vero.'], fr: ['Il est intelligent,', 'il est raffiné,', 'et il a un vrai travail.'], tr: ['Zeki,', 'sofistike,', 've gerçek bir işi var.'], ar: ['هو ذكي،', 'وراقي،', 'وعنده وظيفة حقيقية.'], ja: ['頭が良くて、', '洗練されていて、', 'ちゃんとした仕事もある。'] } } };
const cena = { id: ID, texto: '', ...CENAS[ID] }; if (m !== 'es') cena.ep = cena.ep.replace('T1 E', m === 'tr' ? 'S1 B' : 'S1 E');
const j = JSON.parse(fs.readFileSync(F + `cenas/${cena.id}.json`, 'utf8'));
const partes = cena.p[m].map((x) => x.replace(/'/g, '’')), frase = partes.join(' ').replace(/\s+/g, ' ');
const k = j.cortes, n = j.W.length;
const BW = [[...Array(k[0]).keys()], [...Array(k[1] - k[0]).keys()].map((i) => i + k[0]), [...Array(n - k[1]).keys()].map((i) => i + k[1])];
const BL = [[0, j.lim[0]], [j.lim[0], j.lim[1]], [j.lim[1], j.D]];
const nome = `curto-${m}-${cena.id}`;

// ---------- página (mesmas trocas do _gera.cjs) ----------
const L = {
  es: { lang: 'es', pre: 'EL TRUCO DE', pre2: 'TRUCO DE', depoisVideo: 'para aprender <em>inglés</em>', esseE: 'Este es el', passo: 'PASO', lab: 'LO QUE REALMENTE DICEN', real: 'VELOCIDAD REAL', rep: 'REPETICIÓN', btn: ['Repetir', 'Más lento', 'EN', 'ES'], cenaTxt: 'escena', t1: 'Bájala a<br><em>0,4x.</em>', t2: 'Ve acelerando<br><em>poco a poco.</em>', t2b: 'Hasta llegar a la<br><em>velocidad real.</em>', t3: 'Luego entrena<br><em>parte por parte.</em>', t4: 'Repite hasta que sea<br><em>automático.</em>', fim: 'Repite hasta entender<br><em>un episodio completo.</em>', cta: '' },
  it: { lang: 'it', pre: 'IL TRUCCO DI', pre2: 'TRUCCO DI', depoisVideo: 'per imparare l’<em>inglese</em>', esseE: 'Questo è il', passo: 'PASSO', lab: 'QUELLO CHE DICONO DAVVERO', real: 'VELOCITÀ REALE', rep: 'RIPETIZIONE', btn: ['Ripeti', 'Più lento', 'EN', 'IT'], cenaTxt: 'scena', t1: 'Rallenta a<br><em>0,4x.</em>', t2: 'Accelera<br><em>poco a poco.</em>', t2b: 'Fino ad arrivare alla<br><em>velocità reale.</em>', t3: 'Poi allenati<br><em>pezzo per pezzo.</em>', t4: 'Ripeti finché diventa<br><em>automatico.</em>', fim: 'Ripeti finché capisci<br><em>un episodio intero.</em>', cta: '' },
  fr: { lang: 'fr', pre: 'L’ASTUCE DE', pre2: 'L’ASTUCE DE', depoisVideo: 'pour apprendre l’<em>anglais</em>', esseE: 'C’est', passo: 'ÉTAPE', lab: 'CE QU’ILS DISENT VRAIMENT', real: 'VITESSE RÉELLE', rep: 'RÉPÉTITION', btn: ['Répéter', 'Plus lent', 'EN', 'FR'], cenaTxt: 'scène', t1: 'Ralentis à<br><em>0,4x.</em>', t2: 'Accélère<br><em>petit à petit.</em>', t2b: 'Jusqu’à la<br><em>vitesse réelle.</em>', t3: 'Puis entraîne-toi<br><em>morceau par morceau.</em>', t4: 'Répète jusqu’à ce que<br><em>ce soit automatique.</em>', fim: 'Répète jusqu’à comprendre<br><em>un épisode entier.</em>', cta: '' },
  tr: { lang: 'tr', pre: 'İŞTE O NUMARA', pre2: 'NUMARA', depoisVideo: '<em>İngilizce</em> öğrenmek için', esseE: 'İşte o', passo: 'ADIM', lab: 'GERÇEKTE NE DİYORLAR', real: 'GERÇEK HIZ', rep: 'TEKRAR', btn: ['Tekrarla', 'Yavaşlat', 'EN', 'TR'], cenaTxt: 'sahne', t1: 'Hızı düşür:<br><em>0,4x.</em>', t2: 'Yavaş yavaş<br><em>hızlandır.</em>', t2b: 'Ta ki<br><em>gerçek hıza kadar.</em>', t3: 'Sonra çalış:<br><em>parça parça.</em>', t4: 'Tekrar et, ta ki<br><em>otomatik olana kadar.</em>', fim: 'Tekrar et, ta ki<br><em>koca bir bölümü anlayana kadar.</em>', cta: '' },
  ar: { lang: 'ar', pre: 'حيلة', pre2: 'حيلة', depoisVideo: 'عشان تتعلم <em>الإنجليزي</em>', esseE: 'هذي', passo: 'خطوة', lab: 'وش يقولون بالضبط', real: 'السرعة الحقيقية', rep: 'تكرار', btn: ['كرر', 'أبطأ', 'EN', 'ع'], cenaTxt: 'مشهد', t1: 'نزّل السرعة إلى<br><em>0.4x</em>', t2: 'سرّعها<br><em>شوي شوي.</em>', t2b: 'لين توصل إلى<br><em>السرعة الحقيقية.</em>', t3: 'بعدها تدرب<br><em>جزء جزء.</em>', t4: 'كرر لين يصير<br><em>تلقائي.</em>', fim: 'كرر لين تفهم<br><em>حلقة كاملة.</em>', cta: '' },
  ja: { lang: 'ja', pre: '聞き取りのコツ', pre2: '聞き取りのコツ', depoisVideo: '<em>英語</em>を学ぶなら', esseE: 'これが', passo: 'ステップ', lab: '実際に言っていること', real: '本来の速さ', rep: 'リピート', btn: ['もう一度', 'ゆっくり', 'EN', '訳'], cenaTxt: 'シーン', t1: 'まず速度を<br><em>0.4xに。</em>', t2: '少しずつ<br><em>速くする。</em>', t2b: '最後は<br><em>本来の速さで。</em>', t3: '次は<br><em>区切って練習。</em>', t4: '自然に聞こえるまで<br><em>くり返す。</em>', fim: 'くり返して、いつか<br><em>一話まるごと。</em>', cta: '' },
}[m];
const js = (x) => JSON.stringify(x);
let s = fs.readFileSync(F + 'curto-modelo.html', 'utf8');
const tr = (a, b) => { if (s.split(a).length !== 2) throw new Error('modelo: não achei/repetido: ' + String(a).slice(0, 70)); s = s.replace(a, () => b); };
const trRe = (re, b) => { if (!re.test(s)) throw new Error('modelo: não achei ' + re); s = s.replace(re, () => b); };
const webm = F + `cenas/${cena.id}.webm`;
if (!fs.existsSync(webm)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', F + `cenas/${cena.id}.mp4`, '-an', '-c:v', 'libvpx-vp9', '-crf', '24', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '4', webm]);
trRe(/src="https:\/\/media\.srv1198551\.hstgr\.cloud\/es-series\/[^"]+"/, `src="cenas/${cena.id}.webm"`);
tr('const A=94.61,B=96.85;', `const A=${j.A},B=${+(j.A + j.D).toFixed(3)};`);
trRe(/const EN_PARTES=\[.*?\];/, `const EN_PARTES=${js(partes)};`);
trRe(/const FRASE_EN=".*?";/, `const FRASE_EN=${js(frase)};`);
trRe(/const P=\[.*?\];/, `const P=${js(j.W.map((w) => [w[2], '', 1]))};`);
trRe(/const ENV=\[.*?\];/, `const ENV=${js(j.ENV)};`);
trRe(/const W=\[.*?\];/, `const W=${js(j.W)};`);
trRe(/const BW=\[.*?\];/, `const BW=${js(BW)};`);
trRe(/const BL=\[.*?\];/, `const BL=${js(BL.map((b, i) => [b[0], b[1], '', partes[i]]))};`);
tr('viewBox="0 0 112 100"', `viewBox="0 0 ${j.ENV.length} 100"`);
if (m === 'tr') {
  tr('<span>Money Heist · EP4</span><span>scene 38/123</span>', `<span>Money Heist · ${cena.ep}</span><span>scene ${cena.n}/${cena.tot}</span>`);
  tr('<span>WHAT SHE ACTUALLY SAYS</span>', '<span>WHAT THEY ACTUALLY SAY</span>');
} else {
  const t = L;
  tr('<span>Money Heist · EP4</span><span>scene 38/123</span>', `<span>Friends · ${cena.ep}</span><span>${t.cenaTxt} ${cena.n}</span>`);
  tr('<span>WHAT SHE ACTUALLY SAYS</span>', `<span>${t.lab}</span>`);
  tr('<b data-r="0.4">0.4x</b><b data-r="0.6">0.6x</b><b data-r="0.8">0.8x</b>', dc('<b data-r="0.4">§0.4x</b><b data-r="0.6">§0.6x</b><b data-r="0.8">§0.8x</b>'.replace(/§/g, '')).replace(/data-r="0,/g, 'data-r="0.'));
  tr('<b id="bR">Repeat</b><b id="bS">Slower</b><b id="bES">ES</b><b id="bEN">EN</b>', `<b id="bR">${t.btn[0]}</b><b id="bS">${t.btn[1]}</b><b id="bES">${t.btn[2]}</b><b id="bEN">${t.btn[3]}</b>`);
  tr(`$('spd').textContent=rate+'x';`, PONTO ? `$('spd').textContent=String(rate)+'x';` : `$('spd').textContent=String(rate).replace('.',',')+'x';`);
  s = s.split(`$('labr').textContent=r+'x';`).join(PONTO ? `$('labr').textContent=String(r)+'x';` : `$('labr').textContent=String(r).replace('.',',')+'x';`);
  s = s.split(`$('labr').textContent='REAL SPEED';`).join(`$('labr').textContent=${js(t.real)};`);
  tr(`$('labr').textContent='REPEAT '+n;`, `$('labr').textContent=${js(t.rep + ' ')}+n;`);
  tr('<span>Tap <b>Learn More</b></span>', `<span>${t.cta}</span>`);
  const a = s.indexOf('function MARCA(w){'), b = s.indexOf('\n', s.indexOf("TRICK</text></svg>'}"));
  if (a < 0 || b < 0) throw new Error('modelo: MARCA');
  s = s.slice(0, a) + `function MARCA(w,semPre){const cor=['#E8453C','#F6B400','#2E7BE6','#E8453C','#F6B400','#2E7BE6'];const L='FRIENDS'.split('');
  return '<div class="lock" style="--w:'+(w||340)+'px">'+(semPre?'':'<span class="pre">${t.pre}</span>')+'<span class="fr">'+L.map((c,i)=>c+(i<L.length-1?'<i style="background:'+cor[i]+'"></i>':'')).join('')+'</span></div>'}` + s.slice(b);
  tr(`.marca{filter:none}`, `.lock{width:var(--w);max-width:100%;margin:0 auto;text-align:center;line-height:1}
.lock .pre{display:block;font:900 calc(var(--w)*.068)/1 Inter,system-ui,sans-serif;letter-spacing:.16em;color:#FFD24A;margin-bottom:3px;padding-left:.16em}
.lock .fr{display:inline-flex;align-items:center;font-family:'Bebas Neue',Impact,sans-serif;font-size:calc(var(--w)*.2);color:#fff;letter-spacing:.01em;text-shadow:0 6px 24px rgba(0,0,0,.6)}
.lock .fr i{display:inline-block;width:calc(var(--w)*.026);height:calc(var(--w)*.026);border-radius:50%;margin:0 calc(var(--w)*.014);transform:translateY(-.06em);box-shadow:0 0 12px currentColor}
.marca{filter:none}`);
  trRe(/'<span class="hk">to learn <em>Spanish<\/em><\/span>'/, `'<span class="hk">${t.depoisVideo}</span>'`);
  trRe(/const TIT=\{.*?\};/, `const TIT={0.4:['${t.passo} 1','${t.t1}'],0.6:['${t.passo} 2','${t.t2}'],0.8:['${t.passo} 2','${t.t2}'],1:['${t.passo} 2','${t.t2b}']};`);
  trRe(/topo\('STEP 3','[^']*'\)/, `topo('${t.passo} 3','${t.t3}')`);
  trRe(/topo\('STEP 4','[^']*'\)/, `topo('${t.passo} 4','${t.t4}')`);
  trRe(/topo\('','Keep repeating[^']*'\)/, `topo('','${t.fim}')`);
  tr("'<div class=\"entra\">'+MARCA(340)+'</div>'", "'<div class=\"entra\">'+MARCA(300)+'</div>'");
  tr("That&rsquo;s the</small>'+MARCA(340));", `${t.esseE} <b style="color:#FFD24A">${t.pre2}</b></small>'+MARCA(340,true));`);
  tr('.hk{display:inline-block;font:900 31px/1', '.hk{display:inline-block;white-space:nowrap;font:900 26px/1');
  trRe(/<p class="k" id="k">[^<]*<\/p><p class="q" id="q">.*?<\/p><\/div>/, '<p class="k" id="k"></p><p class="q" id="q"></p></div>');
  tr('<div class="hsub" id="hsub">to learn <em>Spanish</em></div>', '<div class="hsub" id="hsub">' + t.depoisVideo + '</div>');
  trRe(/<html lang="[^"]*"/, `<html lang="${t.lang}"`);
}
s = s.replace('family=Bebas+Neue', 'family=Bebas+Neue&family=Inter:wght@600;700;800;900&family=Alexandria:wght@600;800;900&family=Noto+Sans+JP:wght@600;800;900').split('Inter,system-ui').join("Inter,Alexandria,'Noto Sans JP',system-ui").split('ui-monospace,monospace').join("'DejaVu Sans Mono',Alexandria,'Noto Sans JP',monospace");
if (m === 'ar') s = s.replace('</style>', '.q,.hk,.hsub,.tr,.btns b,.big,.lab span,.k,.bar span{letter-spacing:0!important;unicode-bidi:plaintext}.lock .pre{letter-spacing:0!important;font-size:calc(var(--w)*.11)!important}.q{line-height:1.3!important}</style>');
if (m === 'ja') s = s.replace('</style>', '.q{letter-spacing:0!important;font-size:27px!important;line-height:1.2!important}</style>');
if (m === 'tr') s = s.replace('</style>', '.q{font-size:25px!important}</style>');
const pagina = `${nome}.html`;
if (process.env.SO_PAGINA) { fs.writeFileSync(F + pagina, s); process.exit(0); }
fs.writeFileSync(F + pagina, s);

// ---------- servidor local com Range (o vídeo precisa de seek) ----------
const srv = http.createServer((req, res) => {
  const f = path.join(F, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(F) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  const tam = fs.statSync(f).size, tipo = f.endsWith('.mp4') ? 'video/mp4' : f.endsWith('.webm') ? 'video/webm' : f.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream';
  const rg = req.headers.range && req.headers.range.match(/bytes=(\d*)-(\d*)/);
  if (rg) { const a = +rg[1] || 0, b = rg[2] ? +rg[2] : tam - 1; res.writeHead(206, { 'Content-Type': tipo, 'Content-Range': `bytes ${a}-${b}/${tam}`, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1 }); fs.createReadStream(f, { start: a, end: b }).pipe(res); }
  else { res.writeHead(200, { 'Content-Type': tipo, 'Content-Length': tam, 'Accept-Ranges': 'bytes' }); fs.createReadStream(f).pipe(res); }
});
await new Promise((r) => srv.listen(3171, '127.0.0.1', r));

// ---------- grava (porta do _grava.mjs) ----------
const saida = F + `out/${nome}.mp4`; fs.mkdirSync(F + 'out', { recursive: true });
const FPS = 30, ESC = 1080 / 405, tmp = F + `out/${nome}-quadros`;
fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
const { chromium } = (await import('playwright-core')).default;
const browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: ESC });
await page.goto('http://127.0.0.1:3171/' + pagina, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '.stage{border-radius:0!important;box-shadow:none!important}.side{display:none!important}body{padding:0!important}' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(async () => {
  const v = document.getElementById('v');
  v.muted = true; v.pause();
  await new Promise((r) => (v.readyState >= 2 ? r() : v.addEventListener('loadeddata', r, { once: true })));
  const R = (window.__R = { t: 0, waits: [], play: null, log: [], visto: new Map(), fim: false });
  const virgula = !/^(en|ar|ja)/.test(document.documentElement.lang);
  window.espera = (ms) => new Promise((r) => R.waits.push({ at: R.t + ms / 1000 - 1e-9, r }));
  window.toca = (rate, a = 0, b = D) => new Promise((r) => {
    document.getElementById('spd').textContent = (virgula ? String(rate).replace('.', ',') : String(rate)) + 'x';
    R.play = { rate, a, b, ini: R.t, r }; R.log.push({ t: R.t, rate, a: A + a, b: A + b });
  });
  window.__FIM = () => { R.fim = true; };
  const tick = () => new Promise((r) => setTimeout(r, 0));
  const seek = (x) => new Promise((r) => { if (Math.abs(v.currentTime - x) < 1e-4) return r(); v.addEventListener('seeked', r, { once: true }); v.currentTime = x; });
  window.__passo = async (dt) => {
    R.t += dt;
    let pos = null;
    for (let volta = 0; volta < 20; volta++) {
      let mexeu = false;
      if (R.play) { const p = R.play, x = p.a + (R.t - p.ini) * p.rate; if (x >= p.b - 1e-6) { R.play = null; pos = p.b; p.r(); mexeu = true; } else pos = x; }
      const prontas = R.waits.filter((w) => w.at <= R.t); R.waits = R.waits.filter((w) => w.at > R.t);
      prontas.forEach((w) => w.r()); if (prontas.length) mexeu = true;
      for (let i = 0; i < 4; i++) await tick();
      if (!mexeu) break;
    }
    if (R.play) pos = R.play.a + (R.t - R.play.ini) * R.play.rate;
    if (pos != null) await seek(A + Math.min(pos, D));
    for (const an of document.getAnimations()) {
      if (!R.visto.has(an)) { R.visto.set(an, R.t - dt); an.pause(); }
      an.currentTime = (R.t - R.visto.get(an)) * 1000;
    }
    ph();
    return R.fim;
  };
  roda();
  for (let i = 0; i < 4; i++) await tick();
  await window.__passo(0);
});
const st = await page.$('#st');
let q = 0;
for (;;) {
  await st.screenshot({ path: `${tmp}/${String(q).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
  q++;
  const fim = await page.evaluate((dt) => window.__passo(dt), 1 / FPS);
  if (fim || q > FPS * 180) break;
}
const plog = await page.evaluate(() => window.__R.log);
await browser.close(); srv.close();
const dur = q / FPS;
const fil = plog.map((p, i) => {
  let r = p.rate, at = []; while (r < 0.5) { at.push('atempo=0.5'); r /= 0.5; } at.push('atempo=' + r.toFixed(4));
  const ms = Math.round(p.t * 1000);
  return `[0:a]atrim=start=${p.a}:end=${p.b},asetpts=PTS-STARTPTS,${at.join(',')},adelay=${ms}|${ms}[a${i}]`;
}).join(';') + ';' + plog.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${plog.length}:normalize=0,apad,atrim=0:${dur.toFixed(3)}[out]`;
const wav = saida.replace(/\.mp4$/, '.wav');
// 12/12/2026: loudnorm no mesmo filtro do apad (silêncio infinito) travava o ffmpeg pra sempre em algumas durações (parou a fábrica de 05 a 11/12).
// Agora em 2 passos: monta o áudio finito e só depois normaliza o volume. Nada de juntar de novo.
const cru = saida.replace(/\.mp4$/, '-cru.wav'), LIM = { timeout: 3 * 60e3, killSignal: 'SIGKILL' };
execFileSync('ffmpeg', ['-nostdin', '-y', '-loglevel', 'error', '-i', F + `cenas/${cena.id}.mp4`, '-filter_complex', fil, '-map', '[out]', '-ar', '48000', '-ac', '2', cru], LIM);
execFileSync('ffmpeg', ['-nostdin', '-y', '-loglevel', 'error', '-i', cru, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', wav], LIM);
fs.unlinkSync(cru);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${tmp}/%05d.jpg`, '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-vf', 'scale=1080:1920', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', dur.toFixed(3), saida]);
fs.rmSync(tmp, { recursive: true, force: true }); fs.unlinkSync(wav); fs.unlinkSync(F + pagina);
// ---------- confere ----------
const pr = (a) => execFileSync('ffprobe', ['-v', 'error', ...a, saida]).toString().trim();
const wh = pr(['-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0']).replace(/,+$/, ''), du = +pr(['-show_entries', 'format=duration', '-of', 'csv=p=0']);
const au = pr(['-select_streams', 'a', '-show_entries', 'stream=codec_name', '-of', 'csv=p=0']);
log('gravado', wh, du.toFixed(1) + ' s', plog.length + ' trechos', au);
if (wh !== '1080,1920' || du < 25 || du > 100 || !au || plog.length < 15) throw new Error('reprovado no QA');
