// Menú, preguntas desplegables y «Personalizar cookies». Sin JavaScript todo el contenido sigue estando.
(function () {
  var nav = document.getElementById('site-navigation');
  var boton = document.querySelector('.abrir-menu');
  var ancho = window.matchMedia('(min-width:1181px)');
  var todos = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
  var menu = function (abrir) { nav.classList.toggle('abierto', abrir); boton.setAttribute('aria-expanded', abrir ? 'true' : 'false'); };
  if (nav && boton) boton.addEventListener('click', function () { menu(!nav.classList.contains('abierto')); });

  todos('#site-navigation .con-panel', function (li) {
    var a = li.firstElementChild;
    var poner = function (si) { li.classList.toggle('abierto', si); a.setAttribute('aria-expanded', si ? 'true' : 'false'); };
    var sinDestino = /#$/.test(a.getAttribute('href') || '');
    a.addEventListener('click', function (e) {
      var abierto = li.classList.contains('abierto');
      // En el móvil, el primer toque abre la lista; si la entrada tiene página propia, el segundo lleva a ella
      if (sinDestino || (!ancho.matches && !abierto)) { e.preventDefault(); li.classList.remove('cerrado'); poner(ancho.matches ? true : !abierto); }
    });
    li.addEventListener('mouseenter', function () { if (ancho.matches) { li.classList.remove('cerrado'); a.setAttribute('aria-expanded', 'true'); } });
    li.addEventListener('mouseleave', function () { if (ancho.matches) { li.classList.remove('cerrado'); poner(false); } });
    li.addEventListener('focusin', function () { if (ancho.matches && !li.classList.contains('cerrado')) a.setAttribute('aria-expanded', 'true'); });
    li.addEventListener('focusout', function (e) { if (ancho.matches && !li.contains(e.relatedTarget)) { li.classList.remove('cerrado'); poner(false); } });
  });
  todos('.abrir-lista', function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !nav) return;
    if (nav.classList.contains('abierto')) { menu(false); boton.focus(); return; }
    var li = document.activeElement && document.activeElement.closest('.con-panel');
    if (li) { li.classList.add('cerrado'); li.classList.remove('abierto'); li.firstElementChild.setAttribute('aria-expanded', 'false'); li.firstElementChild.focus(); }
  });

  todos('.elementor-toggle .elementor-tab-title', function (t) {
    var cambiar = function (e) {
      e.preventDefault();
      var si = t.classList.toggle('elementor-active');
      t.setAttribute('aria-expanded', si ? 'true' : 'false');
      if (t.nextElementSibling) t.nextElementSibling.classList.toggle('elementor-active', si);
    };
    t.addEventListener('click', cambiar);
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') cambiar(e); });
  });

  todos('[data-revisar-cookies]', function (b) {
    b.addEventListener('click', function () {
      window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      if (window.googlefc.showRevocationMessage) window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
      else alert('El mensaje de privacidad aún no está disponible. Puedes gestionar las cookies desde los ajustes de tu navegador.');
    });
  });
})();
