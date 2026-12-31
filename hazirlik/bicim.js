/* Hazırlık Merkezi — metin biçimlendirme
   {H2SO4} → H₂SO₄, {Fe(CN)6^3-} → Fe(CN)₆³⁻ (süslü parantez içi kimyasal formül)
   ^{..} / ^x üst simge, _{..} / _x alt simge, [[pay|payda]] alt alta kesir,
   <=> ⇌, -> →, " * " çarpma noktası (aşağıda), <mol s="SMILES"></mol> iskelet formülü */
(function () {
  'use strict';
  var H = window.HZ = window.HZ || {};

  function formul(s) {
    return s
      .replace(/\^([0-9]*[+\-−])/g, function (m, c) { return '<sup>' + c.replace('-', '−') + '</sup>'; })
      .replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
  }

  function kesir(pay, payda) {
    return '<span class="kes"><span class="ky">' + pay + '</span><span class="ka">' + payda + '</span></span>';
  }

  // [[a|b]]: köşeli parantez derinliğini sayarak çöz ([[[A^−]|[HA]]] gibi içerikler için)
  function kesirleriCoz(s) {
    var out = '', i = 0;
    while (i < s.length) {
      if (s.charAt(i) === '[' && s.charAt(i + 1) === '[') {
        var j = i + 2, derin = 0, ayrac = -1, son = -1;
        for (; j < s.length; j++) {
          var c = s.charAt(j);
          if (c === '[') derin++;
          else if (c === ']') {
            if (derin === 0 && s.charAt(j + 1) === ']') { son = j; break; }
            if (derin > 0) derin--;
          } else if (c === '|' && derin === 0 && ayrac < 0) ayrac = j;
        }
        if (son > 0 && ayrac > 0) {
          out += kesir(kesirleriCoz(s.slice(i + 2, ayrac)), kesirleriCoz(s.slice(ayrac + 1, son)));
          i = son + 2;
          continue;
        }
      }
      out += s.charAt(i); i++;
    }
    return out;
  }

  function bicim(s) {
    if (s == null) return '';
    s = String(s);
    s = s.replace(/<=>/g, '⇌').replace(/(^|[^<!\-])->/g, '$1→');
    s = s.replace(/\^\{([^}]*)\}/g, function (m, a) { return '<sup>' + a.replace(/-/g, '−') + '</sup>'; });
    s = s.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
    s = s.replace(/\{([^{}<>]+)\}/g, function (m, a) { return formul(a); });
    s = s.replace(/\^(-?−?\d+(?:[.,]\d+)?|[a-zA-Z+\-−°])/g, function (m, a) { return '<sup>' + a.replace(/^-/, '−') + '</sup>'; });
    s = s.replace(/_(\d+|[a-zA-Z])/g, '<sub>$1</sub>');
    s = kesirleriCoz(s);
    s = s.replace(/ \* /g, '<span class="cd">.</span>');
    return s;
  }

  // Sayıyı Türkçe biçimde yaz: 0,25 — bilimsel gösterim 2,5.10⁻³
  function sayi(x, b) {
    if (typeof x !== 'number' || !isFinite(x)) return String(x);
    if (b == null) b = 2;
    var t = x.toFixed(b);
    if (b > 0) t = t.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    if (t === '-0') t = '0';
    return t.replace('.', ',').replace('-', '−');
  }
  // Sabit ondalık (sondaki sıfırlar kalsın)
  function sayiS(x, b) {
    return x.toFixed(b).replace('.', ',').replace('-', '−');
  }
  function bilimsel(x, anl) {
    if (x === 0) return '0';
    anl = anl || 2;
    var us = Math.floor(Math.log10(Math.abs(x)));
    var m = x / Math.pow(10, us);
    m = Number(m.toFixed(anl - 1));
    if (Math.abs(m) >= 10) { m = m / 10; us += 1; }
    var ms = sayi(m, anl - 1);
    if (us === 0) return ms;
    if (ms === '1') return '10<sup>' + String(us).replace('-', '−') + '</sup>';
    return ms + '<span class="cd">.</span>10<sup>' + String(us).replace('-', '−') + '</sup>';
  }

  H.bicim = bicim;
  H.kesir = kesir;
  H.sayi = sayi;
  H.sayiS = sayiS;
  H.bilimsel = bilimsel;
})();
