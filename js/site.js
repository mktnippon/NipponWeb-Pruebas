(function () {
  var menu = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.textContent = open ? '\u00D7' : '\u2630';
  }

  if (menu && nav) {
    menu.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) setMenu(false);
    });
  }


  var waButton = document.querySelector('.wa-float');
  var waMenu = document.getElementById('wa-float-menu');
  if (waButton && waMenu) {
    function setWhatsAppMenu(open) {
      waMenu.hidden = !open;
      waButton.setAttribute('aria-expanded', String(open));
    }
    waButton.addEventListener('click', function () {
      setWhatsAppMenu(waMenu.hidden);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.wa-float-wrap')) setWhatsAppMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !waMenu.hidden) {
        setWhatsAppMenu(false);
        waButton.focus();
      }
    });
    waMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setWhatsAppMenu(false);
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
