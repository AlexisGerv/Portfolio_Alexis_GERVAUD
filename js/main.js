const nav=document.getElementById('navbar');
window.addEventListener('scroll',()=>{nav.classList.toggle('ancree',window.scrollY>80)});
const toggle=document.getElementById('menuToggle'),liens=document.getElementById('navLiens');
toggle.addEventListener('click',()=>{toggle.classList.toggle('actif');liens.classList.toggle('ouverte')});
liens.querySelectorAll('a').forEach(a=>{a.addEventListener('click',()=>{toggle.classList.remove('actif');liens.classList.remove('ouverte')})});
const revelations=document.querySelectorAll('.revelation');
const observateur=new IntersectionObserver((entries)=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('visible'),i*100);observateur.unobserve(entry.target)}})},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
revelations.forEach(el=>observateur.observe(el));
window.addEventListener('scroll',()=>{const y=window.scrollY;const accueil=document.querySelector('.accueil-contenu');if(accueil&&y<window.innerHeight){accueil.style.transform=`translateY(${y*.3}px)`;accueil.style.opacity=1-(y/(window.innerHeight*.8))}});

const modale=document.getElementById('modale');
const modaleCadre=document.getElementById('modaleCadre');
const modaleTitre=document.getElementById('modaleTitre');
const modaleOnglet=document.getElementById('modaleOnglet');
const modaleFermer=document.getElementById('modaleFermer');

function ouvrirModale(url,titre){
  modaleCadre.src=url;
  modaleTitre.textContent=titre;
  modaleOnglet.href=url;
  modale.classList.add('ouverte');
  document.body.style.overflow='hidden';
}
function fermerModale(){
  modale.classList.remove('ouverte');
  document.body.style.overflow='';
  setTimeout(()=>{modaleCadre.src=''},400);
}

modaleFermer.addEventListener('click',fermerModale);
document.addEventListener('keydown',e=>{if(e.key==='Escape')fermerModale()});
document.querySelectorAll('.projet-lien[data-url]').forEach(lien=>{
  lien.addEventListener('click',e=>{
    e.preventDefault();
    ouvrirModale(lien.dataset.url,lien.dataset.titre||'Projet');
  });
});

function basculerTutoriel(bouton){
  const carte=bouton.closest('.projet-carte');
  const detailElement=carte.querySelector('.projet-detail');
  if(detailElement){
    detailElement.classList.toggle('active');
    bouton.classList.toggle('active');
  }
}
