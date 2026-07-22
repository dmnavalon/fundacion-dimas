document.documentElement.classList.add('js');
// nav scroll state + mobile toggle
const nav=document.querySelector('.nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>30),{passive:true});
const tgl=document.querySelector('.nav__toggle'),links=document.querySelector('.nav__links');
tgl?.addEventListener('click',()=>{tgl.classList.toggle('open');links.classList.toggle('open')});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{tgl.classList.remove('open');links.classList.remove('open')}));

// reveal on scroll
const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// timeline: rellena el riel al entrar en vista
document.querySelectorAll('.timeline').forEach(tl=>{
  const fill=tl.querySelector('.timeline__fill');if(!fill)return;
  const grow=()=>fill.style.height=(tl.offsetHeight-12)+'px';
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){grow();o.disconnect()}}),{threshold:.15}).observe(tl);
  addEventListener('resize',()=>{if(parseInt(fill.style.height))grow()});
});

// gallery tabs (galeria page)
document.querySelectorAll('[data-tab]').forEach(t=>t.addEventListener('click',e=>{
  e.preventDefault();
  document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  const f=t.dataset.tab;
  document.querySelectorAll('[data-cat]').forEach(fig=>{
    fig.style.display=(f==='all'||fig.dataset.cat===f)?'':'none';
  });
}));

// contact form (demo — no backend en la maqueta)
document.querySelector('#contactForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const b=e.target.querySelector('button[type=submit]');
  b.textContent='¡Mensaje enviado! Gracias 🙌';b.disabled=true;
  e.target.reset();
  setTimeout(()=>{b.textContent='Enviar mensaje';b.disabled=false},4000);
});
