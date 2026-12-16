document.querySelectorAll('.nav-group>button').forEach(button=>{
  button.addEventListener('click',()=>{
    const group=button.parentElement;
    const open=group.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    document.querySelectorAll('.nav-group').forEach(other=>{
      if(other!==group){other.classList.remove('open');other.querySelector('button').setAttribute('aria-expanded','false')}
    });
  });
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.nav-group')) document.querySelectorAll('.nav-group').forEach(group=>{
    group.classList.remove('open');group.querySelector('button').setAttribute('aria-expanded','false');
  });
});
const menuButton=document.querySelector('.menu-toggle');
menuButton?.addEventListener('click',()=>{
  const open=document.querySelector('.mobile-nav').classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'Fechar':'Menu';
});
document.querySelector('#contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const subject=encodeURIComponent('Contato pelo site QCloud — '+location.pathname);
  const body=encodeURIComponent(`Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\nEmpresa: ${data.get('empresa')}\nPágina: ${location.href}\n\nMensagem:\n${data.get('mensagem')}`);
  location.href=`mailto:comercial@qualitytechnology.com.br?subject=${subject}&body=${body}`;
});

// Formulários da copy revisada: preserva envio pelo aplicativo de e-mail.
document.querySelectorAll('[data-qcloud-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const body=Array.from(data.entries()).map(([k,v])=>k+': '+v).join('\n');location.href='mailto:comercial@qualitytechnology.com.br?subject='+encodeURIComponent('Contato pelo site QCloud — '+location.pathname)+'&body='+encodeURIComponent(body+'\nPágina: '+location.href)}));
