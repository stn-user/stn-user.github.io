document.documentElement.classList.add('js');

const menu=document.querySelector('.hamb'),nav=document.querySelector('.navlinks');
if(menu&&nav){
  const setMenu=open=>{
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  };
  menu.addEventListener('click',()=>{
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click',event=>{
    if(event.target instanceof Element&&event.target.closest('a')&&nav.classList.contains('open')){
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click',event=>{
    if(!nav.contains(event.target)&&!menu.contains(event.target))setMenu(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 821px)').addEventListener('change',()=>setMenu(false));
}
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent(String(data.get('subject')||'Contact depuis le site'));const body=encodeURIComponent(`Bonjour,\n\n${data.get('message')}\n\nPrénom : ${data.get('firstName')}\nNom : ${data.get('lastName')}\nEmail : ${data.get('email')}`);location.href=`mailto:ultimatesoftwareprivate@gmail.com?subject=${subject}&body=${body}`;});}
