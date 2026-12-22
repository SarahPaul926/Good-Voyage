const nav=document.querySelector('.navbar');
const onScroll=()=>nav&&nav.classList.toggle('scrolled',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();
// The hovered or tapped card stays open, so the row never snaps back
const cards=document.querySelectorAll('.cardArticle');
cards.forEach(c=>['mouseenter','click'].forEach(e=>c.addEventListener(e,()=>cards.forEach(x=>x.classList.toggle('cardActive',x===c)))));
// Gentle one-time fade as sections come into view
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
document.querySelectorAll('.choose,.services .row,.info_content,.block .text,.service-info,.ct-card').forEach(el=>{el.classList.add('reveal');io.observe(el)});

const icons=document.querySelectorAll('.services-icons a');
// No backend yet: connect this to an email or form service
const form=document.querySelector('#contactForm');
if(form)form.onsubmit=e=>{e.preventDefault();form.querySelector('output').textContent='Demo form: your message has not been sent yet.'};

const burger=document.querySelector('.burger');
if(burger)burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));

const setNav=()=>nav&&!nav.classList.contains('open')&&document.documentElement.style.setProperty('--nav',nav.offsetHeight+'px');
addEventListener('resize',setNav);addEventListener('scroll',setNav,{passive:true});setNav();
// Selected service stays coloured
const pick=a=>icons.forEach(x=>{x.classList.toggle('on',x===a);x.toggleAttribute('aria-current',x===a)});
// A tapped icon stays selected; scrolling by hand then follows the section on screen
let follow=false;
icons.forEach(a=>a.addEventListener('click',()=>{follow=false;pick(a)}));
['wheel','touchmove'].forEach(e=>addEventListener(e,ev=>{if(!ev.target.closest||!ev.target.closest('.services-icons'))follow=true},{passive:true}));
addEventListener('scroll',()=>{if(!follow)return;let cur=icons[0];icons.forEach(a=>{const s=document.querySelector(a.hash);if(s&&s.getBoundingClientRect().top<innerHeight*.5)cur=a});if(cur)pick(cur)},{passive:true});
if(icons.length)pick([...icons].find(a=>a.hash===location.hash)||icons[0]);
// Phones: shorten long paragraphs
document.querySelectorAll('.choose p,.service-info p,.info p,.information p').forEach(p=>{if(p.textContent.length<300)return;p.classList.add('clamp');
const b=document.createElement('button');b.className='more';b.textContent='Read more';p.after(b);
b.onclick=()=>b.textContent=p.classList.toggle('clamp')?'Read more':'Show less'});
