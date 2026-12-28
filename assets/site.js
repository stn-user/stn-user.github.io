document.documentElement.classList.add('js');

const menu=document.querySelector('.hamb'),nav=document.querySelector('.navlinks');
if(menu&&nav){
  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  });
  nav.addEventListener('click',event=>{
    if(event.target instanceof HTMLAnchorElement&&nav.classList.contains('open')){
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded','false');
      menu.setAttribute('aria-label','Ouvrir le menu');
    }
  });
}
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent(String(data.get('subject')||'Contact depuis le site'));const body=encodeURIComponent(`Bonjour,\n\n${data.get('message')}\n\nNom : ${data.get('name')}\nEmail : ${data.get('email')}`);location.href=`mailto:ultimatesoftwareprivate@gmail.com?subject=${subject}&body=${body}`;});}
