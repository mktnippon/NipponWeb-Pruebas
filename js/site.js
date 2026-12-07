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



  // Blog NIPPON: filtros y artículos editoriales
  var blogGrid = document.getElementById('blog-grid');
  var articles = [
    {id:'mantenimiento-preventivo',category:'Mantenimiento',date:'Guía práctica',title:'¿Por qué es importante el mantenimiento preventivo?',summary:'Una revisión a tiempo ayuda a detectar desgastes, reducir imprevistos y conservar el buen funcionamiento del vehículo.',image:'assets/img/mantenimiento-preventivo-correctivo-portada.jpg',read:'4 min',body:[['Prevenir antes que corregir','El mantenimiento preventivo permite revisar los componentes del vehículo antes de que presenten una falla. No se trata únicamente de cambiar aceite: también implica verificar frenos, llantas, suspensión, fluidos, filtros y otros sistemas importantes.'],['Cada vehículo tiene sus propios intervalos','Las recomendaciones pueden variar según el fabricante, el modelo, el año, el kilometraje y las condiciones de uso. Por eso es importante consultar el manual del propietario y llevar un registro de los servicios realizados.'],['Una inversión en tranquilidad','Atender señales de desgaste y cumplir con las revisiones recomendadas puede ayudar a evitar daños mayores y a mantener el vehículo en condiciones adecuadas de funcionamiento. En NIPPON podemos orientarte sobre el mantenimiento que corresponde a tu vehículo.']]},
    {id:'check-engine',category:'Tecnología',date:'Conocimiento técnico',title:'¿Qué significa que se encienda la luz Check Engine?',summary:'Conocé qué indica esta alerta del tablero y por qué un diagnóstico adecuado es el primer paso.',image:'assets/img/diagnostico-automotriz-portada.jpg',read:'3 min',body:[['Una alerta que no conviene ignorar','La luz Check Engine indica que el sistema de gestión del motor ha detectado una condición que requiere revisión. Puede estar relacionada con distintos sensores, componentes o sistemas del vehículo.'],['La luz no identifica por sí sola la causa','Aunque la alerta sea la misma, el origen puede ser diferente en cada vehículo. Un escaneo permite leer los códigos registrados por la computadora, pero esos códigos deben interpretarse junto con pruebas y una revisión técnica.'],['¿Qué deberías hacer?','Si la luz permanece encendida, lo recomendable es coordinar una revisión. Si parpadea o el vehículo presenta pérdida importante de potencia, vibraciones fuertes o ruidos inusuales, detené la marcha en un lugar seguro y buscá asistencia.']]},
    {id:'subaru-mantenimiento',category:'Mundo Subaru',date:'Especial Subaru',title:'Mantenimiento Subaru: la importancia de conocer tu modelo',summary:'Cada modelo tiene características y requerimientos que conviene considerar al planificar sus servicios.',image:'assets/img/mecanica-general-portada.jpg',read:'4 min',body:[['No todos los Subaru son iguales','La configuración mecánica, el año y la versión influyen en los procedimientos y repuestos que requiere cada vehículo. Conocer esas diferencias permite realizar revisiones más acertadas.'],['Seguir las especificaciones es fundamental','Los intervalos de servicio, lubricantes y procedimientos deben corresponder a las especificaciones del fabricante para cada modelo. También es importante considerar el uso que recibe el vehículo y las condiciones de conducción.'],['Atención especializada','Un equipo familiarizado con la marca puede ayudarte a identificar los puntos de revisión relevantes y mantener un historial ordenado de servicios. En SUBIE PLANET nos enfocamos en el mantenimiento y la atención especializada para vehículos Subaru.']]},
    {id:'antes-de-viajar',category:'Temas varios',date:'Consejos para conductores',title:'Antes de salir de viaje: puntos básicos que conviene revisar',summary:'Una lista sencilla para preparar tu vehículo antes de un recorrido largo.',image:'assets/img/suspension-direccion-portada.jpg',read:'3 min',body:[['Revisá las llantas','Comprobá la presión en frío según la recomendación del fabricante y observá que no existan cortes, deformaciones o desgaste irregular. No olvidés revisar la llanta de repuesto si tu vehículo cuenta con ella.'],['Verificá fluidos y visibilidad','Revisá los niveles de aceite, refrigerante y líquido limpiaparabrisas. Asegurate de que las luces funcionen y que las escobillas limpien correctamente el parabrisas.'],['Frenos y condiciones generales','Si notás ruidos, vibraciones o cambios en la respuesta del pedal de freno, es mejor revisar el sistema antes de viajar. También conviene comprobar que no haya testigos de advertencia encendidos.']]},
    {id:'soluciones-industriales',category:'Industria',date:'Soluciones técnicas',title:'El mantenimiento especializado también mueve a la industria',summary:'La continuidad de las operaciones depende de equipos, sistemas y revisiones realizadas con criterio técnico.',image:'assets/img/sistema-electrico-electronico-portada.jpg',read:'3 min',body:[['La importancia de anticiparse','En entornos industriales, una falla inesperada puede afectar la operación, la seguridad y los tiempos de producción. Un plan de mantenimiento ayuda a identificar condiciones que requieren atención.'],['Cada instalación tiene necesidades particulares','Los sistemas electromecánicos, hidráulicos y de protección contra incendios requieren evaluación según su diseño, uso y condiciones de operación. No existe una única solución aplicable a todas las instalaciones.'],['Acompañamiento técnico','La revisión periódica y la documentación de los trabajos realizados facilitan la toma de decisiones y contribuyen a una operación más ordenada. NITECSO desarrolla soluciones técnicas para necesidades del sector industrial.']]}
  ];
  function articleCard(a){return '<a class="blog-card" href="blog-articulo.html?articulo='+encodeURIComponent(a.id)+'"><div class="blog-card-image"><img src="'+a.image+'" alt="" loading="lazy"><span>'+a.category+'</span></div><div class="blog-card-body"><div class="blog-card-meta">'+a.date+' <span>'+a.read+' de lectura</span></div><h3>'+a.title+'</h3><p>'+a.summary+'</p><strong>Leer artículo <b>↗</b></strong></div></a>';}
  function renderBlog(filter){if(!blogGrid)return;var list=filter==='Todos'?articles:articles.filter(function(a){return a.category===filter;});blogGrid.innerHTML=list.map(articleCard).join('');}
  if(blogGrid){renderBlog('Todos');document.querySelectorAll('.blog-filter').forEach(function(btn){btn.addEventListener('click',function(){document.querySelectorAll('.blog-filter').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');renderBlog(btn.getAttribute('data-filter'));});});}
  var articleHeading=document.getElementById('article-heading');
  var articleContent=document.getElementById('article-content');
  if(articleHeading&&articleContent){var requested=new URLSearchParams(window.location.search).get('articulo');var selected=articles.find(function(a){return a.id===requested;})||articles[0];document.title=selected.title+' | Blog NIPPON';articleHeading.innerHTML='<span class="eyebrow">'+selected.category+' / '+selected.date+'</span><h1>'+selected.title+'</h1><p>'+selected.summary+'</p><div class="article-meta">NIPPON · '+selected.read+' de lectura</div><img class="article-cover" src="'+selected.image+'" alt="">';articleContent.innerHTML=selected.body.map(function(part){return '<section><h2>'+part[0]+'</h2><p>'+part[1]+'</p></section>';}).join('')+'<div class="article-signoff">Nippon Products &amp; Service<br><span>Conocimiento en movimiento.</span></div>';}

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
