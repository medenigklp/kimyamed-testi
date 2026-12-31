#!/usr/bin/env node
/* Deneme kurucu: node arac/deneme_kur.js oabt 6
   Var olan denemeler korunur (öğrenci sonuçları sıraya bağlıdır); yalnız kullanılmamış
   hazır sorulardan yeni denemeler eklenir. Eksik kalan yerler üretilmiş hesap sorularıyla dolar. */
const fs = require('fs');
const path = require('path');
const KOK = path.resolve(__dirname, '..') + '/';
const pid = process.argv[2] || 'oabt';
const hedefSayi = +(process.argv[3] || 6);

global.window = { addEventListener() {}, HZ: { SURUM: 'arac' } };
global.document = { currentScript: null, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() {}, removeEventListener() {}, documentElement: { setAttribute() {} } };
global.localStorage = { getItem() { return null; }, setItem() {} };
global.location = { pathname: '/arac/', search: '?p=' + pid, hash: '' };
function yukle(f) { new Function('window', 'document', 'HZ', fs.readFileSync(KOK + f, 'utf8'))(global.window, global.document, global.window.HZ); }
yukle('bicim.js'); yukle('motor.js'); yukle('uretec.js');
yukle('veri/paket-' + pid + '.js');
const H = window.HZ, D = H.veri, P = D.paket[pid];
const denemeDosya = 'veri/' + pid + '-denemeler.js';
P.dosyalar.filter(f => f !== denemeDosya).forEach(yukle);
let mevcut = [];
if (fs.existsSync(KOK + denemeDosya)) { yukle(denemeDosya); mevcut = D.deneme[pid] || []; }

const kullanilan = new Set();
mevcut.forEach(d => d.sorular.forEach(r => { if (typeof r === 'string') kullanilan.add(r); }));

// Alan başına hazır/üretilmiş soru payı
const dagilim = P.sinav.dagilim;
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

const yeniler = [];
for (let n = mevcut.length; n < hedefSayi; n++) {
  const no = n + 1, sorular = [], harf = [0, 0, 0, 0, 0];
  let eksik = false;
  function enGerekli(adaylar, harfAl) { // cevap harfi en az kullanılan adayı seç
    let iyi = null, iyiPuan = 1e9;
    adaylar.forEach((a, i) => { const p = harf[harfAl(a)] * 100 + (hash(String(a) + no) % 97); if (p < iyiPuan) { iyiPuan = p; iyi = i; } });
    return iyi;
  }
  dagilim.forEach(([aid, kota]) => {
    const alan = P.alanlar.find(a => a.id === aid);
    const konular = alan.konular.filter(k => D.konu[k]);
    const gl = Object.keys(D.uretec).filter(g => konular.includes(D.uretec[g].konu));
    const kuyruk = konular.map(k => (D.konu[k].sorular || []).map(q => q.id).filter(id => !kullanilan.has(id)));
    const kalanToplam = kuyruk.reduce((a, q) => a + q.length, 0);
    const kalanDeneme = hedefSayi - n;
    const hazirPay = Math.min(kota, kalanToplam, Math.max(kota - gl.length, Math.round(kalanToplam / kalanDeneme)));
    const secilen = [];
    let k = (no * 3) % konular.length, bos = 0;
    while (secilen.length < hazirPay && bos < konular.length * 3) {
      const q = kuyruk[k];
      if (q.length) {
        const i = enGerekli(q, id => D.soru[id].d);
        const id = q.splice(i, 1)[0];
        kullanilan.add(id); secilen.push([k, id]); harf[D.soru[id].d]++; bos = 0;
      } else bos++;
      k = (k + 1) % konular.length;
    }
    const tipler = gl.slice().sort((a, b) => (hash(a + no) % 997) - (hash(b + no) % 997));
    let t = 0;
    while (secilen.length < kota && tipler.length && t < kota * 4) {
      const g = tipler[t % tipler.length];
      const ki = konular.indexOf(D.uretec[g].konu);
      // cevap harfi en çok gereken olacak tohumu ara
      const hedefHarf = harf.indexOf(Math.min.apply(null, harf));
      let tohum = no * 1000 + secilen.length * 10 + 1, deneme = 0;
      while (H.uret(g, tohum).d !== hedefHarf && deneme < 40) { tohum++; deneme++; }
      secilen.push([ki, { g, s: tohum }]); harf[H.uret(g, tohum).d]++;
      t++;
    }
    if (secilen.length < kota) eksik = true;
    secilen.sort((a, b) => a[0] - b[0]);
    secilen.forEach(x => sorular.push(x[1]));
  });
  if (eksik) { console.log('Uyarı: ' + no + '. denemede soru eksik kaldı.'); }
  yeniler.push({ ad: (P.denemeAdKalip || '{n}. Deneme').replace('{n}', no), sorular });
}

const hepsi = mevcut.concat(yeniler);
function ref(r) { return typeof r === 'string' ? "'" + r + "'" : "{ g: '" + r.g + "', s: " + r.s + ' }'; }
let cikti = '/* ' + P.ad + ' denemeleri — arac/deneme_kur.js ile kuruldu.\n   Var olan denemelerin sırasını ve içeriğini değiştirme: kayıtlı sonuçlar buna bağlıdır. */\n';
cikti += "HZ.denemeTanim('" + pid + "', [\n" + hepsi.map(d => {
  return '  { ad: ' + JSON.stringify(d.ad) + (d.not ? ', not: ' + JSON.stringify(d.not) : '') + ', sorular: [\n    ' + d.sorular.map(ref).join(',\n    ') + '\n  ] }';
}).join(',\n') + '\n]);\n';
fs.writeFileSync(KOK + denemeDosya, cikti);

// özet
hepsi.forEach((d, i) => {
  const say = {}; let ur = 0;
  d.sorular.forEach(r => { const q = H.soruAl(r); say[q.alan] = (say[q.alan] || 0) + 1; if (typeof r !== 'string') ur++; });
  const harf = [0, 0, 0, 0, 0]; d.sorular.forEach(r => harf[H.soruAl(r).d]++);
  console.log(d.ad, d.sorular.length, 'soru', JSON.stringify(say), 'üretilmiş', ur, 'cevaplar A-E', harf.join('/'));
});
console.log('Kullanılmayan hazır soru:', Object.keys(D.soru).filter(id => !kullanilan.has(id)).length);
