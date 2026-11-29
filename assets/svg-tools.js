/* WonderSVG Shared Client-Side Utilities (MiniZip + SVG Helpers + Samples) */
(function (global) {
  'use strict';

  /* Pure JS STORE ZIP builder with IEEE 802.3 CRC32 */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    return new TextEncoder().encode(String(input));
  }

  function MiniZip() {
    this.entries = [];
  }
  MiniZip.prototype.add = function (name, content) {
    var nameBytes = toBytes(name);
    var dataBytes = toBytes(content);
    this.entries.push({ name: nameBytes, data: dataBytes, crc: crc32(dataBytes) });
    return this;
  };
  MiniZip.prototype.toBlob = function () {
    var parts = [], central = [], offset = 0;
    for (var i = 0; i < this.entries.length; i++) {
      var e = this.entries[i];
      var lh = new Uint8Array(30 + e.name.length);
      var lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(8, 0, true);
      lv.setUint32(14, e.crc, true);
      lv.setUint32(18, e.data.length, true);
      lv.setUint32(22, e.data.length, true);
      lv.setUint16(26, e.name.length, true);
      lh.set(e.name, 30);
      parts.push(lh, e.data);

      var ch = new Uint8Array(46 + e.name.length);
      var cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint32(16, e.crc, true);
      cv.setUint32(20, e.data.length, true);
      cv.setUint32(24, e.data.length, true);
      cv.setUint16(28, e.name.length, true);
      cv.setUint32(42, offset, true);
      ch.set(e.name, 46);
      central.push(ch);

      offset += lh.length + e.data.length;
    }
    var cdSize = central.reduce(function (a, b) { return a + b.length; }, 0);
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, this.entries.length, true);
    ev.setUint16(10, this.entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [eocd]), { type: 'application/zip' });
  };

  var SAMPLES = {
    thunder: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="10" y="10" width="108" height="108" rx="26" fill="#573AFC"/><path d="M72 24L38 70h24l-8 34 36-48H66l6-32z" fill="#FFCE32"/></svg>',
    orbit: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="64" r="52" fill="#1E293B"/><ellipse cx="64" cy="64" rx="44" ry="18" transform="rotate(-28 64 64)" fill="none" stroke="#38BDF8" stroke-width="8"/><circle cx="64" cy="64" r="14" fill="#F43F5E"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M64 12L108 28v32c0 28-18.5 47.5-44 56-25.5-8.5-44-28-44-56V28L64 12z" fill="#0D9488"/><path d="M46 64l13 13 24-26" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prism: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><polygon points="64,14 114,102 14,102" fill="#70A1FC"/><polygon points="64,14 114,102 64,82" fill="#573AFC"/><circle cx="64" cy="70" r="14" fill="#FFFFFF"/></svg>'
  };

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._tm);
    toast._tm = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function normalizeSvg(svg) {
    var s = String(svg || '').trim();
    if (!s) return '';
    if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    if (!/viewBox=/i.test(s)) {
      var wM = s.match(/\bwidth="([\d.]+)/i), hM = s.match(/\bheight="([\d.]+)/i);
      var w = wM ? parseFloat(wM[1]) : 128, h = hM ? parseFloat(hM[1]) : 128;
      s = s.replace('<svg', '<svg viewBox="0 0 ' + w + ' ' + h + '"');
    }
    return s;
  }

  function expandHex(h) {
    h = h.toLowerCase();
    if (h.length === 4) return '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
    return h.slice(0, 7);
  }

  function extractColors(svg) {
    var counts = new Map();
    var m = String(svg || '').match(/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g) || [];
    for (var i = 0; i < m.length; i++) {
      var hex = expandHex(m[i]);
      counts.set(hex, (counts.get(hex) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort(function (a, b) { return b[1] - a[1]; })
      .map(function (x) { return x[0]; });
  }

  function downloadBlob(blob, filename) {
    var a = document.createElement('a');
    var url = URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
  }

  function downloadText(text, filename, mime) {
    downloadBlob(new Blob([text], { type: mime || 'text/plain;charset=utf-8' }), filename);
  }

  function svgToPngBlob(svg, w, h, bg) {
    return new Promise(function (resolve, reject) {
      var clean = normalizeSvg(svg);
      var img = new Image();
      var url = URL.createObjectURL(new Blob([clean], { type: 'image/svg+xml;charset=utf-8' }));
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var ctx = c.getContext('2d');
        if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
        var pad = bg ? Math.round(Math.min(w, h) * 0.1) : 0;
        ctx.drawImage(img, pad, pad, w - pad * 2, h - pad * 2);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? resolve(b) : reject(new Error('PNG encode failed')); }, 'image/png');
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('SVG load failed')); };
      img.src = url;
    });
  }

  function toReactJsx(svg, name) {
    var comp = (name || 'Logo').replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g, function (_, __, c) { return c.toUpperCase(); }) + 'Icon';
    var jsx = normalizeSvg(svg)
      .replace(/class=/g, 'className=')
      .replace(/stop-color=/g, 'stopColor=')
      .replace(/stop-opacity=/g, 'stopOpacity=')
      .replace(/stroke-width=/g, 'strokeWidth=')
      .replace(/stroke-linecap=/g, 'strokeLinecap=')
      .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
      .replace(/stroke-dasharray=/g, 'strokeDasharray=')
      .replace(/stroke-dashoffset=/g, 'strokeDashoffset=')
      .replace(/fill-rule=/g, 'fillRule=')
      .replace(/clip-rule=/g, 'clipRule=')
      .replace('<svg', '<svg {...props}');
    return 'export const ' + comp + ' = (props) => (\n  ' + jsx + '\n);';
  }

  function toVueSfc(svg) {
    return '<template>\n  ' + normalizeSvg(svg) + '\n</template>\n';
  }

  function toDataUri(svg) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(normalizeSvg(svg));
  }

  function readIncoming(prefix) {
    try {
      var hp = new URLSearchParams(location.hash.slice(1));
      var s = hp.get('svg') || (prefix ? localStorage.getItem(prefix + '_svg') : '');
      var n = hp.get('name') || (prefix ? localStorage.getItem(prefix + '_name') : '');
      if (s) return { svg: normalizeSvg(s), name: n || 'custom-logo' };
    } catch (e) {}
    return null;
  }

  function handoff(page, prefix, svg, name) {
    try {
      localStorage.setItem(prefix + '_svg', normalizeSvg(svg));
      localStorage.setItem(prefix + '_name', name || 'custom-logo');
    } catch (e) {}
    window.location.href = page + '#name=' + encodeURIComponent(name || 'custom-logo');
  }

  function bindSvgUpload(inputEl, dropEl, cb) {
    function handle(file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var txt = String(ev.target.result || '');
        if (!/<svg[\s>]/i.test(txt)) { toast('Please upload a valid .svg file'); return; }
        var nm = (file.name || 'logo').replace(/\.svg$/i, '').toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
        cb(normalizeSvg(txt), nm || 'logo');
      };
      reader.readAsText(file);
    }
    if (inputEl) inputEl.addEventListener('change', function (e) { if (e.target.files[0]) handle(e.target.files[0]); e.target.value = ''; });
    if (dropEl) {
      dropEl.addEventListener('dragover', function (e) { e.preventDefault(); dropEl.classList.add('dragover'); });
      dropEl.addEventListener('dragleave', function () { dropEl.classList.remove('dragover'); });
      dropEl.addEventListener('drop', function (e) { e.preventDefault(); dropEl.classList.remove('dragover'); if (e.dataTransfer.files[0]) handle(e.dataTransfer.files[0]); });
    }
  }

  global.MiniZip = MiniZip;
  global.SvgTools = {
    SAMPLES: SAMPLES,
    toast: toast,
    normalizeSvg: normalizeSvg,
    extractColors: extractColors,
    downloadBlob: downloadBlob,
    downloadText: downloadText,
    svgToPngBlob: svgToPngBlob,
    toReactJsx: toReactJsx,
    toVueSfc: toVueSfc,
    toDataUri: toDataUri,
    readIncoming: readIncoming,
    handoff: handoff,
    bindSvgUpload: bindSvgUpload
  };
})(window);
