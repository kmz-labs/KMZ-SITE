const menuButton=document.querySelector('.menu-btn');
const menu=document.querySelector('#menu');
if(menuButton&&menu){menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
document.querySelectorAll('[data-copy]').forEach(button=>{button.addEventListener('click',async()=>{const target=document.querySelector(button.dataset.copy);const feedback=document.querySelector('[data-copy-feedback]');try{await navigator.clipboard.writeText(target.textContent.trim());if(feedback)feedback.textContent='Copiado.';}catch(e){if(feedback)feedback.textContent='Não foi possível copiar automaticamente; selecione o texto acima.';}});});
