/* Khooneye Ma: shared helpers (background, hearts, photos, time). No layout text lives here; see content.js. */
(function(){
  var C = window.CONTENT || {};
  var ROOT = document.documentElement.getAttribute('data-root') || './';
  var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var HEART_PATH = 'M12 21.2s-7.6-4.6-9.7-9.3C.8 8.5 3 4.4 6.8 4.4c2.1 0 3.6 1.2 5.2 3.1 1.6-1.9 3.1-3.1 5.2-3.1 3.8 0 6 4.1 4.5 7.5-2.1 4.7-9.7 9.3-9.7 9.3z';
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + HEART_PATH + '"/></svg>';
  var COLORS = ['#e98a9c', '#f7c9d1', '#e6c27f', '#d9708a'];

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function $(s, el){ return (el || document).querySelector(s); }
  function $$(s, el){ return [].slice.call((el || document).querySelectorAll(s)); }

  /* ---------- background: stars + floating hearts ---------- */
  function initBackground(opts){
    opts = opts || {};
    var bg = document.getElementById('bg');
    if (!bg) { bg = document.createElement('div'); bg.id = 'bg'; document.body.insertBefore(bg, document.body.firstChild); }
    bg.innerHTML = '<div id="stars"></div><div id="hearts"></div>';
    var stars = $('#stars', bg);
    for (var i = 0; i < 55; i++) {
      var s = document.createElement('i');
      s.className = 'star';
      var size = Math.random() < .15 ? 2.5 : 1.5;
      s.style.cssText = 'left:' + (Math.random()*100) + '%;top:' + (Math.random()*100) + '%;width:' + size + 'px;height:' + size + 'px;--d:' + (3 + Math.random()*4).toFixed(1) + 's;--dl:-' + (Math.random()*6).toFixed(1) + 's';
      stars.appendChild(s);
    }
    if (!document.getElementById('burst')) { var b = document.createElement('div'); b.id = 'burst'; document.body.appendChild(b); }
    var hearts = $('#hearts', bg);
    setInterval(function(){
      if (reduced || document.hidden) return;
      if (opts.when && !opts.when()) return;
      var h = document.createElement('span');
      var size = 10 + Math.random() * 18;
      var op = opts.opacity ? opts.opacity() : (.15 + Math.random() * .3);
      h.className = 'fh';
      h.style.cssText = 'left:' + (Math.random()*96) + '%;width:' + size + 'px;height:' + size + 'px;color:' + COLORS[(Math.random()*COLORS.length)|0] +
        ';--dur:' + (8 + Math.random()*6).toFixed(1) + 's;--op:' + op.toFixed(2) +
        ';--sw:' + (2.5 + Math.random()*2.5).toFixed(1) + 's;--sx:' + (8 + Math.random()*16).toFixed(0) + 'px';
      h.innerHTML = HEART;
      h.addEventListener('animationend', function(e){ if (e.target === h) h.remove(); });
      hearts.appendChild(h);
    }, opts.every || 900);
  }

  /* ---------- heart burst at a point ---------- */
  function burst(x, y, count, small){
    var layer = document.getElementById('burst');
    if (!layer) return;
    if (reduced) count = Math.min(count, 5);
    for (var i = 0; i < count; i++){
      var b = document.createElement('span');
      var a = (Math.PI * 2 * i / count) + Math.random() * .6;
      var dist = (small ? 40 : 90) + Math.random() * (small ? 40 : 110);
      b.className = 'bh';
      b.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--s:' + ((small ? 8 : 14) + Math.random() * (small ? 8 : 18)).toFixed(0) + 'px;' +
        '--dx:' + (Math.cos(a) * dist).toFixed(0) + 'px;--dy:' + (Math.sin(a) * dist - 30).toFixed(0) + 'px;' +
        '--r:' + ((Math.random() - .5) * 80).toFixed(0) + 'deg;--t:' + (1 + Math.random() * .7).toFixed(2) + 's;--c:' + COLORS[(Math.random()*COLORS.length)|0];
      b.innerHTML = HEART;
      b.addEventListener('animationend', function(e){ e.currentTarget.remove(); });
      layer.appendChild(b);
    }
  }

  /* ---------- photos: soft gradient + heart if the file is missing ---------- */
  function photoHTML(file, alt, extraClass, pos){
    var cls = 'ph' + (extraClass ? ' ' + extraClass : '') + (file ? '' : ' missing');
    var img = file ? '<img alt="' + esc(alt || '') + '" decoding="async" loading="lazy" src="' + esc(ROOT + 'images/' + file) + '"' +
      (pos ? ' style="object-position:' + esc(pos) + '"' : '') + '>' : '';
    return '<div class="' + cls + '">' + img + '<div class="ph-heart">' + HEART + '</div></div>';
  }
  function wirePhotos(scope){
    $$('.ph img', scope).forEach(function(img){
      if (img._wired) return; img._wired = true;
      var box = img.parentNode;
      function ok(){ img.classList.add('loaded'); }
      function bad(){ box.classList.add('missing'); }
      if (img.complete) { (img.naturalWidth > 0) ? ok() : bad(); }
      img.addEventListener('load', ok);
      img.addEventListener('error', bad);
    });
  }

  /* ---------- footer ---------- */
  function footer(){
    var f = C.footer || {};
    var el = document.createElement('footer');
    el.className = 'love';
    el.innerHTML = HEART.replace('<svg ', '<svg class="heart" ') +
      '<div class="en">' + esc(f.en) + '</div>' +
      '<div class="fa" lang="fa" dir="rtl">' + esc(f.fa) + '</div>' +
      '<div class="from">— ' + esc(f.from) + '</div>';
    document.body.appendChild(el);
  }

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  function toast(msg){
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- scroll reveal ---------- */
  function reveal(scope){
    var els = $$('.reveal', scope);
    if (!('IntersectionObserver' in window) || reduced) { els.forEach(function(e){ e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function(e){ io.observe(e); });
  }

  /* ---------- storage that never throws ---------- */
  var store = {
    get: function(k, d){ try { var v = localStorage.getItem('km:' + k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } },
    set: function(k, v){ try { localStorage.setItem('km:' + k, JSON.stringify(v)); } catch(e){} }
  };

  /* ---------- time, always in the couple's time zone ---------- */
  var TZ = (C.anniversary && C.anniversary.timeZone) || 'America/Vancouver';
  var dtf = null;
  function parts(date){
    if (!dtf) dtf = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    var o = {};
    dtf.formatToParts(date).forEach(function(p){ if (p.type !== 'literal') o[p.type] = +p.value; });
    if (o.hour === 24) o.hour = 0;
    return o;
  }
  // A wall-clock time in TZ -> real Date. Month is 1-12 and may overflow (13 = Jan next year).
  function zoned(y, m, d, h, mi){
    var guess = Date.UTC(y, m - 1, d, h || 0, mi || 0);
    for (var i = 0; i < 2; i++) {
      var p = parts(new Date(guess));
      var asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      var want = Date.UTC(y, m - 1, d, h || 0, mi || 0);
      guess += want - asUTC;
    }
    return new Date(guess);
  }
  var A = C.anniversary || { year: 2026, month: 6, day: 6, hour: 21, minute: 30 };
  function start(){ return zoned(A.year, A.month, A.day, A.hour, A.minute); }
  // The n-th monthiversary (n=6 -> Dec 6, 2026 at the anniversary time).
  function monthiversary(n){ return zoned(A.year, A.month + n, A.day, A.hour, A.minute); }
  // Midnight at the start of the n-th monthiversary day.
  function monthiversaryDay(n){ return zoned(A.year, A.month + n, A.day, 0, 0); }
  function monthsTogether(now){
    var n = 0;
    while (monthiversary(n + 1) <= now) n++;
    return n;
  }
  function fmtDate(d){
    return d.toLocaleDateString('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric' });
  }
  function parseDay(s){ var a = String(s).split('-'); return zoned(+a[0], +a[1], +a[2], 0, 0); }
  function pad(n){ return (n < 10 ? '0' : '') + n; }

  window.KM = {
    C: C, ROOT: ROOT, reduced: reduced, HEART: HEART, esc: esc, $: $, $$: $$,
    initBackground: initBackground, burst: burst, photoHTML: photoHTML, wirePhotos: wirePhotos,
    footer: footer, toast: toast, reveal: reveal, store: store,
    zoned: zoned, parts: parts, start: start, monthiversary: monthiversary, monthiversaryDay: monthiversaryDay,
    monthsTogether: monthsTogether, fmtDate: fmtDate, parseDay: parseDay, pad: pad, TZ: TZ
  };
})();
