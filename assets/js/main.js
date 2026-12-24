const menuButton=document.querySelector('.menu-btn');
const menu=document.querySelector('#menu');
if(menuButton&&menu){menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
document.querySelectorAll('[data-copy]').forEach(button=>{button.addEventListener('click',async()=>{const target=document.querySelector(button.dataset.copy);const feedback=document.querySelector('[data-copy-feedback]');try{await navigator.clipboard.writeText(target.textContent.trim());if(feedback)feedback.textContent='Copiado.';}catch(e){if(feedback)feedback.textContent='Não foi possível copiar automaticamente; selecione o texto acima.';}});});

(function(){
  const root=document.documentElement;
  const button=document.querySelector('[data-theme-toggle]');
  function current(){return root.dataset.theme==='dark'?'dark':'light';}
  function paint(){
    const dark=current()==='dark';
    if(button){const label=button.querySelector('.theme-label');if(label)label.textContent=dark?'Claro':'Escuro';button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Mudar para tema claro':'Mudar para tema escuro');button.title=dark?'Tema claro':'Tema escuro';}
  }
  paint();
  if(button){button.addEventListener('click',()=>{const next=current()==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('kmz-theme',next);}catch(e){}paint();});}
  try{
    const saved=localStorage.getItem('kmz-theme');
    if(!saved&&window.matchMedia){const mq=window.matchMedia('(prefers-color-scheme: dark)');const apply=e=>{root.dataset.theme=e.matches?'dark':'light';paint();};if(mq.addEventListener)mq.addEventListener('change',apply);}
  }catch(e){}
})();
(function(){
  const tabs=[...document.querySelectorAll('[data-download-tab]')];
  const panels=[...document.querySelectorAll('[data-download-panel]')];
  if(!tabs.length)return;
  function select(name){tabs.forEach(t=>t.setAttribute('aria-selected',String(t.dataset.downloadTab===name)));panels.forEach(p=>{p.hidden=p.dataset.downloadPanel!==name;});}
  tabs.forEach(t=>t.addEventListener('click',()=>select(t.dataset.downloadTab)));
  const ua=navigator.userAgent||'';
  select(/Windows/i.test(ua)?'windows':'android');
})();
