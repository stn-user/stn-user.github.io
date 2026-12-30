const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(String(data.get('subject')||'Contact depuis le site'));
    const body = encodeURIComponent(`Bonjour,\n\n${data.get('message')}\n\nPrénom : ${data.get('firstName')}\nNom : ${data.get('lastName')}\nEmail : ${data.get('email')}`);
    location.href = `mailto:ultimatesoftwareprivate@gmail.com?subject=${subject}&body=${body}`;
  });
  if (location.hash === '#android') {
    form.querySelector('#android-request').selected = true;
  }
  form.hidden = false;
}
