var guion = [
  { t:'cmd', s:'neofetch --off' },
  { t:'out', s:'<span class="t-verde">OS:</span>         Ubuntu 22.04.4 LTS' },
  { t:'out', s:'<span class="t-verde">Shell:</span>      bash 5.1.16' },
  { t:'out', s:'<span class="t-verde">CPU:</span>        Intel Core i5 @ 3.40GHz' },
  { t:'out', s:'<span class="t-verde">Uptime:</span>     <span class="t-amarillo">4 años +</span> de experiencia real' },
  { t:'blank' },
  { t:'cmd', s:'cat profile.json' },
  { t:'out', s:'{' },
  { t:'out', s:'  <span class="t-azul">"nombre"</span>:     <span class="t-cadena">"José Antonio Intzin López"</span>,' },
  { t:'out', s:'  <span class="t-azul">"rol"</span>:        <span class="t-cadena">"Full Stack & DevOps Engineer"</span>,' },
  { t:'out', s:'  <span class="t-azul">"ubicacion"</span>: <span class="t-cadena">"Guadalajara, MX 🇲🇽"</span>,' },
  { t:'out', s:'  <span class="t-azul">"disponible"</span>: <span class="t-verde">true</span>,' },
  { t:'out', s:'  <span class="t-azul">"stack"</span>:      <span class="t-cadena">["PHP", "Laravel", "Node.js"]</span>' },
  { t:'out', s:'}' },
  { t:'blank' },
  { t:'cmd', s:'./stats.sh' },
  { t:'out', s:'<span class="t-gris">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>' },
  { t:'out', s:'  Proyectos en producción  <span class="t-amarillo">→  5+</span>' },
  { t:'out', s:'  Empresas con experiencia <span class="t-amarillo">→  2</span>' },
  { t:'out', s:'  Stack principal          <span class="t-amarillo">→  PHP · Laravel · Node.js</span>' },
  { t:'out', s:'  Servidores administrados <span class="t-amarillo">→  Linux / Windows Server</span>' },
  { t:'out', s:'<span class="t-gris">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>' },
  { t:'blank' },
  { t:'cursor' }
];

var tb = document.getElementById('term-body');
var li = 0, ci = 0, escribiendo = false;

function prompt() {
  return '<span class="t-u">josai</span><span class="t-at">@</span><span class="t-host">devbox</span>'
       + '<span class="t-at">:</span><span class="t-dir">~</span><span class="t-sym"> $ </span>';
}

function escribir() {
  if (li >= guion.length) return;
  var e = guion[li];
  if (e.t === 'blank') {
    var b = document.createElement('div'); b.style.height='8px'; tb.appendChild(b);
    li++; setTimeout(escribir, 70); return;
  }
  if (e.t === 'cursor') {
    var d = document.createElement('div');
    d.className='t-linea';
    d.innerHTML = prompt() + '<span class="t-cursor"></span>';
    tb.appendChild(d); return;
  }
  if (e.t === 'out') {
    var d = document.createElement('div');
    d.className='t-linea';
    d.innerHTML='<span class="t-out">'+e.s+'</span>';
    tb.appendChild(d); tb.scrollTop=tb.scrollHeight;
    li++; setTimeout(escribir, 55); return;
  }
  if (e.t === 'cmd') {
    if (!escribiendo) {
      var d = document.createElement('div');
      d.className='t-linea';
      d.innerHTML=prompt()+'<span class="t-cmd"></span>';
      tb.appendChild(d); ci=0; escribiendo=true;
    }
    var lineas = tb.querySelectorAll('.t-linea');
    var actual = lineas[lineas.length-1].querySelector('.t-cmd');
    if (ci < e.s.length) {
      actual.textContent += e.s[ci]; ci++;
      tb.scrollTop=tb.scrollHeight;
      setTimeout(escribir, 50 + Math.random()*45);
    } else {
      escribiendo=false; li++;
      setTimeout(escribir, 220);
    }
  }
}
setTimeout(escribir, 1700);

var cvs = document.getElementById('particulas');
var ctx = cvs.getContext('2d');
var pts = [];
function resize() { cvs.width=window.innerWidth; cvs.height=window.innerHeight; }
resize();
window.addEventListener('resize', resize);
for (var i=0;i<40;i++) pts.push({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:Math.random()*1.6+.3,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,a:Math.random()*.3+.05});
function loop(){
  ctx.clearRect(0,0,cvs.width,cvs.height);
  pts.forEach(function(p){
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0)p.x=cvs.width; if(p.x>cvs.width)p.x=0;
    if(p.y<0)p.y=cvs.height; if(p.y>cvs.height)p.y=0;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(192,82,42,'+p.a+')'; ctx.fill();
  });
  for(var i=0;i<pts.length;i++) for(var j=i+1;j<pts.length;j++){
    var dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
    if(d<110){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y);
      ctx.strokeStyle='rgba(192,82,42,'+(0.07*(1-d/110))+')'; ctx.lineWidth=.5; ctx.stroke(); }
  }
  requestAnimationFrame(loop);
}
loop();

var proyectos=[
  {id:1,titulo:"Sistema de Mapas Interactivos con Chatbot IA",detalle:["Plataforma Full Stack orientada a la visualización geoespacial y automatización de consultas mediante Inteligencia Artificial.","Arquitectura con autenticación segura, gestión de usuarios, roles y permisos, y carga masiva de datos mediante CSV.","Integra geolocalización avanzada con renderizado en mapas, filtros multicriterio (CCT, estado, municipio) y gestión de visitas y rutas.","Chatbot con IA para asistencia automatizada, mejorando la experiencia del usuario y reduciendo tiempos de consulta."],tecnologias:["PHP","JavaScript","MySQL","Maps API","IA"],imagenes:["login.png","index.png","pines.png","dashboard.png","estadisticas.png","usuarios.png","edit_crear.png","perfil.png","permisos.png","agregar_permisos.png","Roles-index.png","crearrol.png","geocodificacion.png","asignar.png","transferir.png","acercade.png","gestor.png","ticket.png"],enlace:null},
  {id:2,titulo:"Plataforma E-commerce con Panel Administrativo",detalle:["Solución e-commerce con arquitectura escalable para gestión integral de productos, pedidos y contenido dinámico.","Catálogo, promociones y categorías dinámicas. Integración de pagos en línea: tarjeta bancaria y PayPal.","Panel administrativo completo para pedidos, contenido, cuentas de pago e historial de cambios.","Secciones dinámicas: home, eventos, galería, contacto y footer, administrables desde el panel."],tecnologias:["Laravel","PHP","MySQL","JavaScript"],imagenes:["banner rotativo.png","categorias.png","contenido_paginas.png","cuenta_receptora.png","descuentos.png","edit_categorias.png","editar_crear-productos.png","eventos.png","footer-index.png","footer-redes.png","footer.png","index_ecomerce.png","navs_configuracion.png","paginas_navegacion.png","pagos_pay.png","panel.png","productos.png","productos_venta.png","promocion_aplicar.png","promociones.png"],enlace:"https://worldwidegames.com.mx/"},
  {id:3,titulo:"Girasoles la Providencia",detalle:["Desarrollo completo de e-commerce, desde wireframes hasta implementación en producción.","Modelado de base de datos, backend con Laravel y módulos CRUD para productos, usuarios y descuentos.","Integración de pasarelas de pago y panel administrativo para gestión de ventas y catálogo digital."],tecnologias:["Laravel","MySQL","HTML/CSS"],imagenes:["girasoles.png","nosotrosgirasoles.png","galeriagirasoles.png"],enlace:null},
  {id:4,titulo:"Catálogo Digital Interactivo",detalle:["Plataforma para visualización de productos mediante catálogo digital con flipbooks interactivos generados desde PNG.","Sistema dinámico de gestión de contenido adaptado a diferentes tipos de usuario y permisos de acceso.","Permite a administradores gestionar el catálogo de forma autónoma sin conocimientos técnicos."],tecnologias:["PHP","MySQL","JavaScript"],imagenes:["catalogo-a.png","catalogo.png","desc_catalogo.png","libro.png","novedades.png"],enlace:null},
  {id:5,titulo:"Calculadora Digital Comercial",detalle:["Herramienta para cálculo dinámico de valores comerciales, orientada a facilitar procesos internos y toma de decisiones.","Lógica en JavaScript con procesamiento en tiempo real e interfaz simple para usuario no técnico.","Actualmente en uso interno en red local de la empresa."],tecnologias:["JavaScript","HTML/CSS","MySQL"],imagenes:["logincalculadora.png","resultcalculadora.png","calculadorauser.png"],enlace:null}
];

function renderProyectos(){
  var lista=document.getElementById('lista-proyectos');
  proyectos.forEach(function(p,i){
    var num=String(i+1).padStart(2,'0');
    var chips=p.tecnologias.map(function(t){return'<span class="proy-chip">'+t+'</span>';}).join('');
    var btn=p.enlace?'<a href="'+p.enlace+'" target="_blank" class="proy-link-vivo" onclick="event.stopPropagation()">↗ Live</a>':'';
    var imgP=p.imagenes.length?'<img src="./'+p.imagenes[0]+'" alt="'+p.titulo+'">':'';
    var minis=p.imagenes.length>1?'<div class="proy-minis">'+p.imagenes.map(function(n){return'<div class="proy-mini" onclick="abrirLB(\'./'+n+'\')"><img src="./'+n+'" loading="lazy"></div>';}).join('')+'</div>':'';
    var el=document.createElement('div'); el.className='proyecto';
    el.innerHTML='<div class="proy-cabecera" data-id="'+p.id+'"><span class="proy-idx">'+num+'</span><div><div class="proy-titulo">'+p.titulo+'</div><div class="proy-chips">'+chips+'</div></div><div class="proy-controles">'+btn+'<div class="proy-toggle">+</div></div></div>'
      +'<div class="proy-cuerpo" id="c'+p.id+'"><div class="proy-interior"><div class="proy-texto">'+p.detalle.map(function(t){return'<p>'+t+'</p>';}).join('')+'</div><div><div class="proy-img-main">'+imgP+'</div>'+minis+'</div></div></div>';
    el.querySelector('.proy-cabecera').addEventListener('click',function(){
      var open=el.classList.contains('abierto');
      document.querySelectorAll('.proyecto').forEach(function(x){x.classList.remove('abierto');var c=document.getElementById('c'+x.querySelector('[data-id]').getAttribute('data-id'));if(c)c.classList.remove('abierto');});
      if(!open){el.classList.add('abierto');document.getElementById('c'+p.id).classList.add('abierto');}
    });
    lista.appendChild(el);
  });
}

function abrirLB(src){document.getElementById('lb-imagen').src=src;document.getElementById('lightbox').classList.add('abierto');}
function cerrarLB(){document.getElementById('lightbox').classList.remove('abierto');setTimeout(function(){document.getElementById('lb-imagen').src='';},300);}
document.getElementById('lb-cerrar').addEventListener('click',cerrarLB);
document.getElementById('lightbox').addEventListener('click',function(e){if(e.target===this)cerrarLB();});

var pnt=document.getElementById('puntero'), aur=document.getElementById('aura'),mx=0,my=0,ax=0,ay=0;
document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;});
(function f(){ax+=(mx-ax)*.13;ay+=(my-ay)*.13;pnt.style.left=mx+'px';pnt.style.top=my+'px';aur.style.left=ax+'px';aur.style.top=ay+'px';requestAnimationFrame(f);})();
document.querySelectorAll('a,button,.proy-cabecera,.habilidad,.exp,.edu-item,.contacto-enlace').forEach(function(el){el.addEventListener('mouseenter',function(){document.body.classList.add('hover-link');});el.addEventListener('mouseleave',function(){document.body.classList.remove('hover-link');});});

window.addEventListener('scroll',function(){document.getElementById('nav').classList.toggle('sombra',scrollY>20);});

new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.06})
  .observe.bind(new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.06}));

var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.06});
document.querySelectorAll('.seccion').forEach(function(s){obs.observe(s);});

document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var d=document.querySelector(a.getAttribute('href'));if(d){e.preventDefault();d.scrollIntoView({behavior:'smooth'});}});});

document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrarLB();});

window.addEventListener('load',function(){setTimeout(function(){document.getElementById('barra-carga').classList.add('lista');},80);});

renderProyectos();
