const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
if(menu&&nav){
 const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close();});
 window.addEventListener('resize',()=>{if(innerWidth>1200)close();});
}
const viewer=document.getElementById('viewer');
if(viewer){
 document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{
  const img=viewer.querySelector('img');img.src=b.dataset.photo;img.alt=b.dataset.title;
  viewer.querySelector('p').textContent=b.dataset.title;viewer.showModal();
 }));
 viewer.querySelector('.close').addEventListener('click',()=>viewer.close());
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
}
const form=document.getElementById('enquiry');
if(form){
 const interest=form.elements.interest,query=new URLSearchParams(location.search).get('interest');
 if(Array.from(interest.options).some(o=>o.value===query))interest.value=query;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(form),message=['Hello Red Rock Estate, I would like to enquire.','Name: '+f.get('name'),'Phone: '+f.get('phone'),'Interest: '+f.get('interest'),f.get('message')].filter(Boolean).join('\n');
  location.href='https://wa.me/67572950415?text='+encodeURIComponent(message);
 });
}
