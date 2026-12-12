import { WHATSAPP_NUMBER, SISTEMA } from './config.js';
import { VIDEOS_GALERIA, COSTOS_CALCULADORA } from './data.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], nf=new Intl.NumberFormat('es-CO');
const money=n=>`$${nf.format(n)}`;
function wa(text){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
function wireWhatsApp(){ $$('.js-whatsapp').forEach(a=>{a.href=wa('Hola Eduar. Queremos pedir un diagnóstico gratis para nuestro negocio.');a.addEventListener('click',()=>window.gtag?.('event','contact_whatsapp'));}); const calcLink=$('#calc-whatsapp'); if(calcLink) calcLink.addEventListener('click',()=>window.gtag?.('event','contact_whatsapp')); }
function renderVideos(){const holder=$('#video-gallery');if(!holder){initMarquee();return}holder.innerHTML=VIDEOS_GALERIA.map((v,i)=>`<article class="video-card"><div class="phone"><video src="${v.archivo}" muted loop playsinline preload="none" aria-label="Video vertical ${i+1}"></video><button type="button" aria-label="Activar sonido del video ${i+1}">◉</button></div><strong>${(v.vistas/1000).toLocaleString('es-CO',{maximumFractionDigits:1})} mil</strong></article>`).join('');const videos=$$('.video-card video');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.play().catch(()=>{})}else e.target.pause()}),{threshold:.55});videos.forEach(v=>io.observe(v));$$('.video-card button').forEach((b,i)=>b.addEventListener('click',()=>{videos.forEach((v,j)=>{v.muted=j!==i});videos[i].play().catch(()=>{})}))}
function renderPricing(){const holder=$('#pricing-grid');const s=SISTEMA;holder.innerHTML=`<article class="price-card featured single"><p class="eyebrow">Un solo sistema · un solo precio</p><h3>${s.nombre}</h3><div class="price">${s.precio}</div><p class="price-note">${s.tipo} · bono de $500.000 en pauta incluido por 3 meses</p><p>${s.resumen}</p><details open><summary>Qué incluye</summary><ul>${s.incluye.map(x=>`<li>${x}</li>`).join('')}</ul></details><a class="button button-red" href="${wa('Hola Eduar. Quiero activar el Sistema SEEdigital en mi negocio.')}">Activar el sistema</a></article>`}
function renderFaq(){const qs=[['¿La inversión en anuncios está incluida?','El sistema incluye un bono de $500.000 en crédito de pauta en Meta durante los primeros 3 meses. Si tu pauta supera ese bono, la diferencia la pagas directo a Meta desde tu cuenta.'],['¿Garantizas resultados?','No prometemos resultados cerrados. Lo que controlamos es el contenido, la pauta y el costo por conversación; el cierre depende también de tu oferta y de cómo atiendes los mensajes.'],['¿Cuánto tarda en verse algo?','Las primeras conversaciones llegan desde unas horas hasta un día después de activar la campaña. La optimización fina se ve con las semanas.'],['¿De quién es el contenido?','Del cliente; se entrega en los formatos acordados.'],['¿Hay permanencia mínima?','No. El sistema es mes a mes, sin permanencia.'],['¿Cómo se paga?','En dos partes: 50% al inicio del mes y 50% al final del mes. Sin permanencia mínima.'],['¿Trabajan con mi sector?','Trabajamos con negocios de alto valor que venden por WhatsApp o necesitan prospectos calificados: concesionarios, clínicas, inmobiliarias, marcas premium, educación y servicios de ticket alto, en Bogotá, la Sabana y toda Colombia. Lo que cambia es la oferta y los públicos, no el método.'],['¿Necesito tener redes sociales creadas?','No. Si no tienes nada, las creamos y las dejamos listas como parte del arranque. Si ya tienes, las auditamos y las integramos al sistema.'],];$('#faq-list').innerHTML=qs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
function calc(){const inv=+$('#investment').value,cost=+$('#offer').value,rate=Math.max(0,Math.min(100,+$('#close-rate').value||0)),con=Math.floor(inv/cost);$('#investment-output').textContent=money(inv);$('#estimated-conversations').textContent=nf.format(con);$('#estimated-clients').textContent=nf.format(Math.floor(con*rate/100));$('#calc-whatsapp').href=wa(`Hola Eduar. Simulé una inversión de ${money(inv)} al mes con ${$('#offer').selectedOptions[0].textContent} (${money(cost)} por conversación). La estimación es de ${nf.format(con)} conversaciones y ${nf.format(Math.floor(con*rate/100))} clientes con una tasa de cierre del ${rate}%. Quiero hablar de estos números.`)}
function setup(){const sel=$('#offer');if(sel){Object.entries(COSTOS_CALCULADORA).forEach(([label,value])=>sel.add(new Option(`${label} · ${money(value)} por conversación`,value)));['input','change'].forEach(ev=>{$('#investment').addEventListener(ev,calc);$('#offer').addEventListener(ev,calc);$('#close-rate').addEventListener(ev,calc)});calc();}$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);location.href=wa(`Hola Eduar. Somos ${d.get('nombre')} y nuestro negocio es de ${d.get('negocio')}. ${d.get('mensaje')}`)});const menu=$('.menu-toggle');menu.addEventListener('click',()=>{$('#nav-links').classList.toggle('open');menu.setAttribute('aria-expanded',$('#nav-links').classList.contains('open'))});$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>$('#nav-links').classList.remove('open')));const lights=$$('.shift-lights i');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function scrollLights(){const p=scrollY/(document.documentElement.scrollHeight-innerHeight);lights.forEach((l,i)=>l.classList.toggle('active',reduced?i<6:i<Math.ceil(p*10)))}addEventListener('scroll',scrollLights,{passive:true});scrollLights();$$('main .wrap').forEach(el=>el.classList.add('reveal'));const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ro.unobserve(e.target)}}),{threshold:.1});$$('.reveal').forEach(el=>ro.observe(el));wireWhatsApp();renderVideos();renderPricing();renderFaq()}setup();

function initMarquee(){const vids=$$('.mq-card video');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!e.target.src)e.target.src=e.target.dataset.src;e.target.play().catch(()=>{})}else if(e.target.muted)e.target.pause()}),{threshold:.35});vids.forEach(v=>io.observe(v));$$('.mq-card .vol-btn').forEach(btn=>btn.addEventListener('click',()=>{const v=btn.closest('.mq-card').querySelector('video');const wrap=btn.closest('.mq-wrap');const on=v.muted;vids.forEach(o=>o.muted=true);$$('.mq-card .vol-btn').forEach(b=>b.classList.remove('on'));wrap.classList.remove('sound-on');if(on){if(!v.src)v.src=v.dataset.src;v.muted=false;v.play().catch(()=>{});btn.classList.add('on');wrap.classList.add('sound-on')}}))}

function makeDraggable(track){
  let dragging=false,startX=0,baseX=0,curX=0,resumeTimer=null;
  const half=()=>track.scrollWidth/2;
  const norm=x=>{const h=half();x=x%h;if(x>0)x-=h;return x};
  track.style.cursor='grab';track.style.touchAction='pan-y';
  track.addEventListener('pointerdown',e=>{
    if(e.target.closest('button'))return;
    dragging=true;startX=e.clientX;
    const m=new DOMMatrixReadOnly(getComputedStyle(track).transform);
    baseX=curX=m.m41;
    track.style.animation='none';
    track.style.transform=`translateX(${curX}px)`;
    track.style.cursor='grabbing';
    clearTimeout(resumeTimer);
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove',e=>{
    if(!dragging)return;
    curX=norm(baseX+(e.clientX-startX));
    track.style.transform=`translateX(${curX}px)`;
  });
  const end=()=>{
    if(!dragging)return;dragging=false;track.style.cursor='grab';
    resumeTimer=setTimeout(()=>{
      const dur=parseFloat(getComputedStyle(track).getPropertyValue('--dur'))||60;
      const rev=track.classList.contains('rev');
      let progress=-curX/half();
      if(rev)progress=1-progress;
      track.style.transform='';
      track.style.animation='';
      track.style.animationDelay=(-progress*dur)+'s';
    },3000);
  };
  track.addEventListener('pointerup',end);
  track.addEventListener('pointercancel',end);
  track.addEventListener('click',e=>{if(Math.abs(curX-baseX)>6){e.preventDefault();e.stopPropagation()}},true);
}

document.querySelectorAll('.mq-track').forEach(t=>{t.style.setProperty('--dur','85s');makeDraggable(t)});
