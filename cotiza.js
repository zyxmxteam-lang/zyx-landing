/* ZYX · Cotizador compartido
   - Ventana "Cuéntanos qué necesitas" antes de abrir WhatsApp (botones de arriba, menú y páginas sin cotizador).
   - Cotizador fijo al final de cada página de servicio: <div data-zq-inline data-svc="ads"></div>
   - Los demás botones de WhatsApp bajan al cotizador de la página.
   Nunca muestra precios. */
(function () {
  'use strict';
  if (window.__zq) return;
  window.__zq = true;

  var WA = '524421454972';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var T = EN ? {
    title: 'Tell us what you need', sub: 'Three quick taps and we reply on WhatsApp already knowing your business.',
    s1: 'What do you need?', s1h: '(pick one or more)', s2: 'A bit about each one', s3: 'When do you need it?',
    name: 'Your name', nameP: 'e.g. Ana López', biz: 'Your business or brand', bizP: 'e.g. Smile Dental Clinic',
    note: 'Anything else we should know (optional)', noteP: 'Your goal, a reference link…',
    send: 'Send on WhatsApp', foot: 'Free · No commitment · Reply within 24 h', close: 'Close',
    need: 'Pick at least one service and write your name.', brief: 'Your brief', none: 'Nothing selected yet',
    hi: 'Hi ZYX, I want a quote.', lName: 'Name', lBiz: 'Business', lWhen: 'When', lNote: 'Notes',
    when: ['As soon as possible', 'This month', '1 – 3 months', 'Just exploring'],
    svc1: ' service', svcN: ' services'
  } : {
    title: 'Cuéntanos qué necesitas', sub: 'Tres toques y te contestamos por WhatsApp ya sabiendo de tu negocio.',
    s1: '¿Qué necesitas?', s1h: '(puedes elegir varios)', s2: 'Cuéntanos un poco de cada uno', s3: '¿Para cuándo lo necesitas?',
    name: 'Tu nombre', nameP: 'Ej. Ana López', biz: 'Tu negocio o marca', bizP: 'Ej. Clínica Dental Sonríe',
    note: 'Algo más que debamos saber (opcional)', noteP: 'Tu objetivo, un link de referencia…',
    send: 'Enviar por WhatsApp', foot: 'Gratis · Sin compromiso · Te contestamos en menos de 24 h', close: 'Cerrar',
    need: 'Elige al menos un servicio y escribe tu nombre.', brief: 'Tu brief', none: 'Todavía no eliges nada',
    hi: 'Hola ZYX, quiero cotizar.', lName: 'Nombre', lBiz: 'Negocio', lWhen: 'Para cuándo', lNote: 'Notas',
    when: ['Lo antes posible', 'Este mes', '1 – 3 meses', 'Solo explorando'],
    svc1: ' servicio', svcN: ' servicios'
  };

  /* Servicios: [id, color, nombre ES, nombre EN, preguntas [[ES, EN, [opciones ES], [opciones EN]]]] */
  var S = [
    ['sistema', '#22d3ee', 'Sistema de Ventas con IA', 'AI Sales System', [
      ['¿Por dónde te escriben hoy tus clientes?', 'Where do customers message you today?',
        ['WhatsApp', 'Instagram / Facebook', 'Llamadas', 'Formularios de anuncios', 'De todo un poco'],
        ['WhatsApp', 'Instagram / Facebook', 'Phone calls', 'Lead forms', 'A bit of everything']],
      ['¿Cuántos mensajes recibes al mes?', 'How many messages do you get a month?',
        ['Menos de 100', '100 – 500', '500 – 2,000', 'Más de 2,000'],
        ['Under 100', '100 – 500', '500 – 2,000', 'Over 2,000']],
      ['¿Qué quieres que haga por ti?', 'What should it do for you?',
        ['Contestar y agendar', 'Dar seguimiento', 'Ordenar mis clientes', 'Todo el sistema'],
        ['Reply and book', 'Follow up', 'Organize my leads', 'The whole system']]]],
    ['ads', '#4f8ef7', 'Meta Ads', 'Meta Ads', [
      ['¿Qué tipo de negocio tienes?', 'What kind of business do you have?',
        ['Servicios / coach', 'E-commerce', 'Negocio local', 'Infoproducto'],
        ['Services / coach', 'E-commerce', 'Local business', 'Info product']],
      ['¿Ya anuncias en Meta?', 'Do you already advertise on Meta?',
        ['Todavía no', 'Sí, pero no me funciona', 'Sí, y quiero escalar'],
        ['Not yet', "Yes, but it isn't working", 'Yes, and I want to scale']]]],
    ['paginas', '#a855f7', 'Landing page / web', 'Landing page / website', [
      ['¿Para qué es la página?', 'What is the page for?',
        ['Captar leads', 'Vender un producto', 'Agendar citas', 'Un lanzamiento'],
        ['Capture leads', 'Sell a product', 'Book appointments', 'A launch']],
      ['¿Ya tienes sitio web?', 'Do you already have a website?',
        ['No', 'Sí, pero no convierte', 'Sí, quiero una aparte'],
        ['No', "Yes, but it doesn't convert", 'Yes, I want a separate one']]]],
    ['ecom', '#00c48c', 'Tienda Shopify', 'Shopify store', [
      ['¿En qué etapa estás?', 'What stage are you at?',
        ['Desde cero', 'Migrar de otra plataforma', 'Rediseñar mi Shopify'],
        ['From scratch', 'Migrating from another platform', 'Redesign my Shopify']],
      ['¿Cuántos productos vendes?', 'How many products do you sell?',
        ['1 – 10', '10 – 100', 'Más de 100'], ['1 – 10', '10 – 100', 'Over 100']]]],
    ['ugc', '#f97316', 'Videos UGC', 'UGC videos', [
      ['¿Cuántos videos necesitas?', 'How many videos do you need?',
        ['5 videos (Starter)', '10 videos (Growth)', '20 videos (Pro)', 'Recomiéndenme'],
        ['5 videos (Starter)', '10 videos (Growth)', '20 videos (Pro)', 'Recommend me']],
      ['¿Dónde los vas a usar?', 'Where will you use them?',
        ['Anuncios', 'Redes orgánicas', 'Página de producto'], ['Ads', 'Organic social', 'Product page']]]],
    ['aiads', '#ff3b30', 'Anuncios con IA', 'AI ads', [
      ['¿Qué formato te llama más?', 'Which format do you like most?',
        ['Avatar UGC', 'Producto cinematográfico', 'Animado', 'Recomiéndenme'],
        ['Avatar UGC', 'Cinematic product', 'Animated', 'Recommend me']],
      ['¿Cuántos videos al mes?', 'How many videos a month?',
        ['1 – 5', '6 – 15', 'Más de 15'], ['1 – 5', '6 – 15', 'Over 15']]]],
    ['clon', '#e879f9', 'Clon IA', 'AI clone', [
      ['¿Dónde quieres publicar?', 'Where do you want to post?',
        ['TikTok / Reels', 'YouTube', 'LinkedIn', 'En todas'], ['TikTok / Reels', 'YouTube', 'LinkedIn', 'All of them']],
      ['¿En qué idiomas?', 'In which languages?',
        ['Solo español', 'Español + inglés', 'Varios idiomas'], ['Spanish only', 'Spanish + English', 'Several languages']]]],
    ['info', '#facc15', 'Infoproducto', 'Info product', [
      ['¿Qué tienes hoy?', 'What do you have today?',
        ['Solo la idea', 'Ya tengo el contenido', 'Ya vendo y quiero escalar'],
        ['Just the idea', 'I have the content', "I'm selling and want to scale"]],
      ['¿Qué formato imaginas?', 'Which format do you have in mind?',
        ['Curso', 'Masterclass', 'Ebook', 'No sé'], ['Course', 'Masterclass', 'Ebook', 'Not sure']]]],
    ['software', '#a3e635', 'Software a la medida', 'Custom software', [
      ['¿Qué quieres construir?', 'What do you want to build?',
        ['App móvil', 'Web / SaaS', 'Sistema interno', 'IA / Chatbot', 'Automatización'],
        ['Mobile app', 'Web app / SaaS', 'Internal system', 'AI / Chatbot', 'Automation']],
      ['¿En qué etapa estás?', 'What stage are you at?',
        ['Solo es una idea', 'Ya tengo diseños', 'Mejorar algo existente'],
        ['Just an idea', 'I have designs', 'Improve something existing']]]]
  ];
  var BY = {};
  S.forEach(function (s) { BY[s[0]] = s; });
  var L = EN ? 1 : 0;
  function nm(s) { return s[2 + L]; }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /* ---------- estilos ---------- */
  var css = '' +
    '.zq{--zq-b:#262626;color:#fff;font-family:Geist,system-ui,sans-serif;text-align:left}' +
    '.zq *{box-sizing:border-box}' +
    '.zq-h{font-weight:500;margin:0 0 12px;font-size:15px}.zq-h b{font:500 12px "Geist Mono",ui-monospace,monospace;color:#737373;margin-right:10px}.zq-h span{color:#737373;font-weight:400}' +
    '.zq-step{margin-top:26px}.zq-step:first-child{margin-top:0}' +
    '.zq-chips{display:flex;flex-wrap:wrap;gap:8px}' +
    '.zq-svc{display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:0 16px;border-radius:999px;border:1px solid #2a2a2a;background:#050505;color:#d4d4d4;font:500 14.5px Geist,system-ui,sans-serif;cursor:pointer;transition:border-color .2s,background .2s,color .2s}' +
    '.zq-svc:hover{border-color:#666}.zq-svc i{width:9px;height:9px;border-radius:50%;flex:none}' +
    '.zq-svc[aria-pressed=true]{background:#fff;color:#000;border-color:#fff}' +
    '.zq-panel{border:1px solid #1f1f1f;border-radius:20px;padding:6px 20px 16px;background:#070707;margin-top:10px}' +
    '.zq-pt{display:flex;align-items:center;gap:8px;margin-top:14px;font:500 12px "Geist Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}' +
    '.zq-q{font-weight:500;margin:14px 0 8px;font-size:14.5px}' +
    '.zq-opt{display:inline-flex;align-items:center;min-height:40px;padding:0 15px;border-radius:999px;border:1px solid #2a2a2a;background:transparent;color:#d4d4d4;font:400 14px Geist,system-ui,sans-serif;cursor:pointer;margin:0 6px 6px 0;transition:border-color .2s}' +
    '.zq-opt:hover{border-color:#777}.zq-opt[aria-pressed=true]{color:#000;font-weight:500}' +
    '.zq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}' +
    '.zq label{display:flex;flex-direction:column;gap:8px;font-size:14px;color:#a3a3a3}' +
    '.zq-in,.zq-ta{width:100%;background:#0a0a0a;border:1px solid #2a2a2a;border-radius:14px;color:#fff;font:400 15px Geist,system-ui,sans-serif}' +
    '.zq-in{min-height:50px;padding:0 16px}.zq-ta{padding:13px 16px;resize:vertical}' +
    '.zq-in:focus,.zq-ta:focus{outline:none;border-color:#888}' +
    '.zq-send{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;border-radius:999px;border:0;background:#fff;color:#000;font:600 16px Geist,system-ui,sans-serif;cursor:pointer;margin-top:22px;transition:transform .2s,opacity .2s}' +
    '.zq-send:hover{transform:translateY(-2px)}' +
    '.zq-err{min-height:20px;margin-top:10px;color:#fca5a5;font-size:13.5px;text-align:center}' +
    '.zq-foot{margin-top:4px;color:#666;text-align:center;font:500 11.5px "Geist Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}' +
    '.zq button:focus-visible,.zq-x:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    /* modal */
    '.zq-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:flex-start;justify-content:center;padding:4vh 16px;overflow-y:auto;opacity:0;transition:opacity .25s}' +
    '.zq-ov.on{opacity:1}' +
    '.zq-box{position:relative;width:100%;max-width:620px;background:#0a0a0a;color:#fff;text-align:left;font-family:Geist,system-ui,sans-serif;border:1px solid #262626;border-radius:28px;padding:30px 28px 22px;box-shadow:0 40px 120px rgba(0,0,0,.6);transform:translateY(14px);transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
    '.zq-ov.on .zq-box{transform:none}' +
    '.zq-t{margin:0;color:#fff;font-weight:500;font-size:30px;line-height:1.05;letter-spacing:-.04em;padding-right:44px}' +
    '.zq-s{margin:10px 0 24px;color:#a3a3a3;font-size:15px}' +
    '.zq-x{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:50%;border:1px solid #2a2a2a;background:#111;color:#fff;font-size:20px;line-height:1;cursor:pointer}' +
    'html.zq-lock,html.zq-lock body{overflow:hidden}' +
    /* sección al final de cada página */
    '.zq-sec{background:#000;color:#fff;padding:120px 0;border-top:1px solid #161616}' +
    '.zq-wrap{max-width:1240px;margin:0 auto;padding:0 24px;display:flex;flex-wrap:wrap;gap:48px;align-items:flex-start}' +
    '.zq-intro{flex:1 1 320px;position:sticky;top:110px}' +
    '.zq-intro .zq-k{font:500 12px "Geist Mono",ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;display:flex;align-items:center;gap:10px}' +
    '.zq-intro .zq-k i{width:8px;height:8px;border-radius:50%}' +
    '.zq-intro h2{margin:22px 0 0;color:#fff;font-weight:500;font-size:clamp(34px,3.6vw,52px);line-height:1;letter-spacing:-.045em}' +
    '.zq-intro h2 em{font-family:"Instrument Serif",serif;font-weight:400;letter-spacing:-.02em}' +
    '.zq-intro p{margin:20px 0 0;color:#a3a3a3;font-size:17px;max-width:440px}' +
    '.zq-card{flex:999 1 560px;min-width:0;border:1px solid #1f1f1f;border-radius:28px;background:#050505;padding:30px}' +
    '@media (max-width:760px){.zq-sec{padding:84px 0}.zq-intro{position:static}.zq-card{padding:22px 16px}.zq-box{padding:24px 16px 16px;border-radius:24px}.zq-t{font-size:26px}.zq-ov{padding:12px 10px}.zq-svc{min-height:40px;padding:0 13px;gap:7px;font-size:13.5px}.zq-opt{min-height:36px;padding:0 12px;font-size:13.5px;margin:0 5px 5px 0}.zq-panel{padding:4px 14px 12px}.zq-q{font-size:14px;margin:12px 0 7px}}' +
    '@media (prefers-reduced-motion:reduce){.zq-ov,.zq-box,.zq-send{transition:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- formulario ---------- */
  function form(defs) {
    var sel = {}, ans = {}, when = '';
    (defs.length ? defs : ['sistema']).forEach(function (d) { if (BY[d]) sel[d] = true; });
    var root = document.createElement('div');
    root.className = 'zq';
    var h = '<div class="zq-step"><div class="zq-h"><b>01</b>' + T.s1 + ' <span>' + T.s1h + '</span></div><div class="zq-chips">';
    S.forEach(function (s) {
      h += '<button type="button" class="zq-svc" data-zs="' + s[0] + '" aria-pressed="' + (!!sel[s[0]]) + '"><i style="background:' + s[1] + '"></i>' + esc(nm(s)) + '</button>';
    });
    h += '</div></div><div class="zq-step zq-s2"><div class="zq-h"><b>02</b>' + T.s2 + '</div><div class="zq-panels"></div></div>';
    h += '<div class="zq-step"><div class="zq-h"><b>03</b>' + T.s3 + '</div><div>';
    T.when.forEach(function (w) { h += '<button type="button" class="zq-opt" data-zw="' + esc(w) + '" aria-pressed="false">' + esc(w) + '</button>'; });
    h += '</div></div><div class="zq-step zq-grid"><label>' + T.name + '<input class="zq-in" data-zf="name" type="text" autocomplete="name" placeholder="' + T.nameP + '"></label>' +
      '<label>' + T.biz + '<input class="zq-in" data-zf="biz" type="text" autocomplete="organization" placeholder="' + T.bizP + '"></label></div>' +
      '<div class="zq-step"><label>' + T.note + '<textarea class="zq-ta" data-zf="note" rows="3" placeholder="' + T.noteP + '"></textarea></label></div>' +
      '<button type="button" class="zq-send">' + T.send + ' <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg></button>' +
      '<div class="zq-err" role="alert" aria-live="polite"></div><div class="zq-foot">' + T.foot + '</div>';
    root.innerHTML = h;
    var panels = root.querySelector('.zq-panels'), s2 = root.querySelector('.zq-s2');

    function paint(btn, on, color) {
      btn.setAttribute('aria-pressed', String(on));
      btn.style.background = on && color ? color : '';
      btn.style.borderColor = on && color ? color : '';
    }
    function drawPanels() {
      var ids = S.filter(function (s) { return sel[s[0]]; });
      s2.style.display = ids.length ? '' : 'none';
      panels.innerHTML = ids.map(function (s) {
        var p = '<div class="zq-panel" style="border-left:3px solid ' + s[1] + '"><div class="zq-pt" style="color:' + s[1] + '"><i style="width:7px;height:7px;border-radius:50%;background:' + s[1] + '"></i>' + esc(nm(s)) + '</div>';
        s[4].forEach(function (q, qi) {
          p += '<div class="zq-q">' + esc(q[L]) + '</div><div>';
          q[2 + L].forEach(function (o) {
            var k = s[0] + '-' + qi;
            p += '<button type="button" class="zq-opt" data-zk="' + k + '" data-zv="' + esc(o) + '" data-zc="' + s[1] + '" aria-pressed="' + (ans[k] === o) + '"' + (ans[k] === o ? ' style="background:' + s[1] + ';border-color:' + s[1] + '"' : '') + '>' + esc(o) + '</button>';
          });
          p += '</div>';
        });
        return p + '</div>';
      }).join('');
    }
    drawPanels();

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !root.contains(b)) return;
      if (b.dataset.zs) {
        sel[b.dataset.zs] = !sel[b.dataset.zs];
        b.setAttribute('aria-pressed', String(!!sel[b.dataset.zs]));
        drawPanels();
      } else if (b.dataset.zk) {
        var k = b.dataset.zk;
        ans[k] = ans[k] === b.dataset.zv ? '' : b.dataset.zv;
        b.parentNode.querySelectorAll('.zq-opt').forEach(function (o) { paint(o, o.dataset.zv === ans[k], o.dataset.zc); });
      } else if (b.dataset.zw) {
        when = when === b.dataset.zw ? '' : b.dataset.zw;
        b.parentNode.querySelectorAll('.zq-opt').forEach(function (o) { paint(o, o.dataset.zw === when, '#fff'); });
      } else if (b.classList.contains('zq-send')) {
        send();
      }
    });

    function val(f) { return root.querySelector('[data-zf="' + f + '"]').value.trim(); }
    function send() {
      var ids = S.filter(function (s) { return sel[s[0]]; });
      var err = root.querySelector('.zq-err');
      if (!ids.length || !val('name')) {
        err.textContent = T.need;
        (ids.length ? root.querySelector('[data-zf="name"]') : root.querySelector('.zq-svc')).focus();
        return;
      }
      err.textContent = '';
      var m = T.hi + '\n\n';
      ids.forEach(function (s) {
        m += '▸ ' + nm(s) + '\n';
        s[4].forEach(function (q, qi) { var a = ans[s[0] + '-' + qi]; if (a) m += '   • ' + q[L] + ' ' + a + '\n'; });
      });
      if (when) m += '\n' + T.lWhen + ': ' + when;
      m += '\n' + T.lName + ': ' + val('name');
      if (val('biz')) m += '\n' + T.lBiz + ': ' + val('biz');
      if (val('note')) m += '\n' + T.lNote + ': ' + val('note');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
      if (typeof window.fbq === 'function') { try { window.fbq('track', 'Contact'); } catch (x) { /* píxel opcional */ } }
    }
    root.zqSelect = function (id) {
      if (!BY[id] || sel[id]) return;
      sel[id] = true;
      var c = root.querySelector('[data-zs="' + id + '"]');
      if (c) c.setAttribute('aria-pressed', 'true');
      drawPanels();
    };
    return root;
  }

  /* ---------- ventana ---------- */
  var ov = null, lastFocus = null;
  function closeMenu() {
    var mm = document.getElementById('mm');
    if (mm && mm.classList.contains('open')) {
      mm.classList.remove('open');
      document.documentElement.classList.remove('mm-lock');
      var bg = document.querySelector('[aria-controls="mm"]');
      if (bg) bg.setAttribute('aria-expanded', 'false');
    }
  }
  function openModal(svc) {
    closeModal();
    closeMenu();
    lastFocus = document.activeElement;
    ov = document.createElement('div');
    ov.className = 'zq-ov';
    ov.innerHTML = '<div class="zq-box" role="dialog" aria-modal="true" aria-labelledby="zq-t"><button type="button" class="zq-x" aria-label="' + T.close + '">×</button><h2 class="zq-t" id="zq-t">' + T.title + '</h2><p class="zq-s">' + T.sub + '</p></div>';
    ov.querySelector('.zq-box').appendChild(form(svc ? [svc] : []));
    document.body.appendChild(ov);
    document.documentElement.classList.add('zq-lock');
    requestAnimationFrame(function () { ov.classList.add('on'); });
    ov.querySelector('.zq-x').focus();
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.zq-x')) closeModal(); });
  }
  function closeModal() {
    if (!ov) return;
    ov.remove();
    ov = null;
    document.documentElement.classList.remove('zq-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (!ov) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Tab') {
      var f = ov.querySelectorAll('button,input,textarea');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.zyxCotizar = openModal;

  /* ---------- cotizador al final de la página ---------- */
  function mountInline() {
    document.querySelectorAll('[data-zq-inline]').forEach(function (el) {
      var svc = el.getAttribute('data-svc') || '';
      var s = BY[svc] || BY.sistema;
      var head = EN ? (el.getAttribute('data-h') || 'Tell us about your business.') : (el.getAttribute('data-h') || 'Cuéntanos de tu negocio.');
      var em = EN ? 'We send you a tailored proposal.' : 'Te mandamos una propuesta a tu medida.';
      var p = EN ? 'Every business is different, so we quote each project. Answer a few questions and send them on WhatsApp: we arrive already knowing what you need.'
        : 'Cada negocio es distinto, por eso cotizamos cada proyecto. Contesta unas preguntas y mándalas por WhatsApp: llegamos sabiendo qué necesitas.';
      el.innerHTML = '<section class="zq-sec" id="cotiza"><div class="zq-wrap"><div class="zq-intro"><div class="zq-k" style="color:' + s[1] + '"><i style="background:' + s[1] + '"></i>' + (EN ? 'Free quote' : 'Cotización gratis') + '</div>' +
        '<h2>' + esc(head) + ' <em style="color:' + s[1] + '">' + em + '</em></h2><p>' + p + '</p></div><div class="zq-card"></div></div></section>';
      el.querySelector('.zq-card').appendChild(form(svc ? [svc] : []));
    });
  }

  /* ---------- botones de WhatsApp ---------- */
  var SKIP = '.zq, #qz-send, #wa-quote, [data-direct]';
  var TOP = 'header, .pill, .navr, .mm, [class*="mobile-menu"], [class*="float"]';
  function inlineTarget() {
    return document.getElementById('cotiza') || document.getElementById('cotizar');
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest('a[href*="wa.me/' + WA + '"]');
    if (!a || a.closest(SKIP)) return;
    e.preventDefault();
    var svc = a.getAttribute('data-svc') || pageSvc;
    var target = inlineTarget();
    if (a.closest(TOP) || !target) { openModal(svc); return; }
    closeMenu();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    var card = target.querySelector('.zq');
    if (card && card.zqSelect && a.getAttribute('data-svc')) card.zqSelect(a.getAttribute('data-svc'));
    var homeChip = a.getAttribute('data-svc') && target.querySelector('.qz-svc[data-svc="' + a.getAttribute('data-svc') + '"]:not(.on)');
    if (homeChip) homeChip.click();
  }, true);

  var me = document.currentScript || document.querySelector('script[data-zq-svc]');
  var pageSvc = (me && me.getAttribute('data-zq-svc')) || '';
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountInline);
  else mountInline();
})();
