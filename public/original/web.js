// Lo que en WordPress hacían los scripts de OceanWP, Elementor y Easy TOC, en pequeño:
// menú del móvil, desplegables del menú con teclado, preguntas, pestañas, tabla de
// contenidos, fotos de fondo al acercarse, botón de subir y «Personalizar cookies».
(function () {
  // Menú del móvil (OceanWP «dropdown-mobile»): el botón abre la lista hacia abajo
  var boton = document.querySelector('.oceanwp-mobile-menu-icon .mobile-menu');
  var lista = document.getElementById('mobile-dropdown');
  if (boton && lista) {
    var cambiar = function (abrir) {
      lista.style.display = abrir ? 'block' : 'none';
      boton.classList.toggle('opened', abrir);
      boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    };
    boton.addEventListener('click', function (e) { e.preventDefault(); cambiar(lista.style.display !== 'block'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lista.style.display === 'block') { cambiar(false); boton.focus(); } });
    lista.querySelectorAll('.dropdown-toggle').forEach(function (t) {
      var abrirSub = function (e) {
        e.preventDefault(); e.stopPropagation();
        var li = t.closest('li');
        var activo = li.classList.toggle('active');
        var sub = li.querySelector(':scope > ul');
        if (sub) sub.style.display = activo ? 'block' : 'none';
        t.setAttribute('aria-expanded', activo ? 'true' : 'false');
      };
      t.addEventListener('click', abrirSub);
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') abrirSub(e); });
    });
    // Las entradas que en WordPress llevan a «#» (Modelos, Provincias…) abren su lista
    lista.querySelectorAll('a[href="#"], a[href="/#"]').forEach(function (a) {
      var t = a.querySelector('.dropdown-toggle');
      if (t) a.addEventListener('click', function (e) { if (e.target === a) { e.preventDefault(); t.click(); } });
    });
  }
  // Menú de ordenador: los enlaces a «#» no saltan arriba
  document.querySelectorAll('#site-navigation a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  // Desplegables de preguntas (toggle de Elementor)
  document.querySelectorAll('.elementor-toggle .elementor-tab-title').forEach(function (t) {
    var cambiar = function (e) {
      if (e) e.preventDefault();
      var activo = t.classList.toggle('elementor-active');
      t.setAttribute('aria-expanded', activo ? 'true' : 'false');
      var c = t.nextElementSibling;
      if (c) { c.classList.toggle('elementor-active', activo); c.style.display = activo ? 'block' : 'none'; }
    };
    t.addEventListener('click', cambiar);
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') cambiar(e); });
  });

  // Pestañas de Elementor (países de la portada)
  document.querySelectorAll('.elementor-tabs').forEach(function (caja) {
    var titulos = caja.querySelectorAll('.elementor-tab-title');
    var contenidos = caja.querySelectorAll('.elementor-tab-content');
    var activar = function (n, movil) {
      var yaAbierta = movil && caja.querySelector('.elementor-tab-content.elementor-active[data-tab="' + n + '"]');
      titulos.forEach(function (t) { var si = !yaAbierta && t.getAttribute('data-tab') === n; t.classList.toggle('elementor-active', si); t.setAttribute('aria-selected', si ? 'true' : 'false'); t.setAttribute('tabindex', si ? '0' : '-1'); });
      contenidos.forEach(function (c) { var si = !yaAbierta && c.getAttribute('data-tab') === n; c.classList.toggle('elementor-active', si); c.hidden = !si; c.style.display = si ? 'block' : 'none'; });
    };
    contenidos.forEach(function (c) { c.style.display = c.hidden ? 'none' : 'block'; });
    titulos.forEach(function (t) {
      var movil = t.classList.contains('elementor-tab-mobile-title');
      t.addEventListener('click', function () { activar(t.getAttribute('data-tab'), movil); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activar(t.getAttribute('data-tab'), movil); } });
    });
  });

  // Tabla de contenidos (Easy TOC): cerrada al entrar; el botón la abre y la cierra
  document.querySelectorAll('#ez-toc-container .ez-toc-toggle').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var l = b.closest('#ez-toc-container').querySelector('.ez-toc-list');
      if (!l) return;
      var abrir = getComputedStyle(l).display === 'none';
      l.style.display = abrir ? 'block' : 'none';
      b.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    });
  });

  // Fotos de fondo de las secciones: se cargan cuando se acercan a la pantalla (como Elementor)
  var fondos = document.querySelectorAll('.e-con.e-parent:not(.e-lazyloaded), .elementor > .elementor-top-section:not(.e-lazyloaded)');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('e-lazyloaded'); obs.unobserve(e.target); } });
    }, { rootMargin: '200px 0px 200px 0px' });
    fondos.forEach(function (f) { obs.observe(f); });
  } else fondos.forEach(function (f) { f.classList.add('e-lazyloaded'); });

  // «Personalizar cookies»: vuelve a abrir el mensaje de privacidad de Google (cuando esté activo)
  document.querySelectorAll('[data-revisar-cookies]').forEach(function (b) {
    b.addEventListener('click', function () {
      window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      if (window.googlefc.showRevocationMessage) window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
      else alert('El mensaje de privacidad aún no está disponible. Puedes gestionar las cookies desde los ajustes de tu navegador.');
    });
  });

  // Botón de subir (OceanWP): aparece al bajar
  var arriba = document.getElementById('scroll-top');
  if (arriba) {
    var ver = function () { var si = window.scrollY > 100; arriba.style.display = si ? 'block' : 'none'; arriba.style.opacity = si ? '1' : '0'; };
    window.addEventListener('scroll', ver, { passive: true }); ver();
    arriba.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // Retoques de diseño (04-12-2026, public/original/mejoras.css): marca las tarjetas con marco gris,
  // las cajas azules con halo y los botones verdes de Elementor, que cada página define con su propio
  // identificador, para darles un estilo común. Solo añade clases: sin mejoras.css no cambia nada.
  if (document.querySelector('link[href$="/mejoras.css"]')) {
    document.querySelectorAll('#main .elementor-element-populated, #main .elementor-section').forEach(function (e) {
      var s = getComputedStyle(e).boxShadow || '';
      if (/inset/.test(s)) e.classList.add('cc-tarjeta');
      else if (/rgba?\(37, 96, 145/.test(s)) e.classList.add('cc-caja');
    });
    document.querySelectorAll('#main .elementor-button').forEach(function (b) {
      if (getComputedStyle(b).backgroundColor === 'rgb(97, 206, 112)') b.classList.add('cc-boton');
    });
  }
})();
