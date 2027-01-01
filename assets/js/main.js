const menuButton=document.querySelector('.menu-btn');
const menu=document.querySelector('#menu');
if(menuButton&&menu){menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
document.querySelectorAll('[data-copy]').forEach(button=>{button.addEventListener('click',async()=>{const target=document.querySelector(button.dataset.copy);const scope=button.closest('[data-download-panel]')||button.closest('article')||document;const feedback=[...scope.querySelectorAll('[data-copy-feedback]')].find(el=>button.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)||scope.querySelector('[data-copy-feedback]');try{await navigator.clipboard.writeText(target.textContent.trim());if(feedback)feedback.textContent='Copiado.';}catch(e){if(feedback)feedback.textContent='Não foi possível copiar automaticamente; selecione o texto acima.';}});});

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
    if(!saved&&window.matchMedia){const mq=window.matchMedia('(prefers-color-scheme: dark)');const apply=e=>{try{if(localStorage.getItem('kmz-theme'))return;}catch(_){}root.dataset.theme=e.matches?'dark':'light';paint();};if(mq.addEventListener)mq.addEventListener('change',apply);}
  }catch(e){}
})();
(function(){
  const tabs=[...document.querySelectorAll('[data-download-tab]')];
  const options=[...document.querySelectorAll('[data-download-app]')];
  const details=[...document.querySelectorAll('[data-download-detail]')];
  if(!tabs.length||!options.length)return;
  const platformName=document.querySelector('[data-download-platform-name]');
  const params=new URLSearchParams(location.search);
  let platform=params.get('sistema');
  if(platform!=='android'&&platform!=='windows'&&platform!=='linux')platform=/Windows/i.test(navigator.userAgent||'')?'windows':(/Linux/i.test(navigator.userAgent||'')&&!/Android/i.test(navigator.userAgent||'')?'linux':'android');
  let app=params.get('app')||'eletronic';
  function available(option){return option.dataset.platforms.split(/\s+/).includes(platform);}
  function render(updateUrl){
    if(!options.some(o=>o.dataset.downloadApp===app&&available(o)))app=options.find(available).dataset.downloadApp;
    tabs.forEach(t=>{const active=t.dataset.downloadTab===platform;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
    if(platformName)platformName.textContent=platform==='windows'?'Windows':(platform==='linux'?'Linux':'Android');
    options.forEach(o=>{
      const show=available(o),active=show&&o.dataset.downloadApp===app;
      o.hidden=!show;o.setAttribute('aria-expanded',String(active));o.classList.toggle('is-selected',active);
      o.querySelectorAll('[data-platform-status]').forEach(s=>{s.hidden=s.dataset.platformStatus!==platform;});
    });
    details.forEach(d=>{d.hidden=!(d.dataset.platform===platform&&d.dataset.app===app);});
    document.querySelectorAll('[data-platform-section]').forEach(s=>{s.hidden=s.dataset.platformSection!==platform;});
    if(updateUrl){const url=new URL(location.href);url.searchParams.set('sistema',platform);url.searchParams.set('app',app);history.replaceState(null,'',url);}
  }
  tabs.forEach(t=>t.addEventListener('click',()=>{platform=t.dataset.downloadTab;render(true);}));
  options.forEach(o=>o.addEventListener('click',()=>{app=o.dataset.downloadApp;render(true);}));
  render(false);
})();

(function(){
  // Menu: Escape fecha e devolve o foco; clicar num link fecha
  const btn=document.querySelector('.menu-btn'),nav=document.querySelector('#menu');
  if(btn&&nav){
    const sync=()=>btn.setAttribute('aria-label',nav.classList.contains('open')?'Fechar menu':'Abrir menu');
    sync();btn.addEventListener('click',sync);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');sync();btn.focus();}});
    nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');sync();}});
  }
  // theme-color acompanha o tema escolhido (barra do Android)
  const metas=document.querySelectorAll('meta[name="theme-color"]');
  const paintBar=()=>{const dark=document.documentElement.dataset.theme==='dark';metas.forEach(m=>m.removeAttribute('media'));metas.forEach(m=>m.setAttribute('content',dark?'#071a12':'#0b2e1f'));};
  paintBar();
  const tg=document.querySelector('[data-theme-toggle]');
  if(tg)tg.addEventListener('click',()=>setTimeout(paintBar,0));
  if(window.matchMedia){const mq2=window.matchMedia('(prefers-color-scheme: dark)');if(mq2.addEventListener)mq2.addEventListener('change',()=>setTimeout(paintBar,0));}
  // Abas de download: setas do teclado (padrão WAI-ARIA)
  const tabs=[...document.querySelectorAll('[data-download-tab]')];
  tabs.forEach((tab,i)=>{
    tab.addEventListener('keydown',e=>{
      if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
      e.preventDefault();
      const next=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];
      tabs.forEach(t=>t.tabIndex=t===next?0:-1);next.focus();next.click();
    });
    tab.addEventListener('click',()=>tabs.forEach(t=>t.tabIndex=t===tab?0:-1));
  });
})();

(function(){
  var form=document.querySelector('#feedback-form');
  if(!form)return;
  var action='gmail';
  form.querySelectorAll('[data-feedback-action]').forEach(function(btn){btn.addEventListener('click',function(){action=btn.dataset.feedbackAction;});});
  var tipoEl=form.querySelector('#fb-tipo'),appEl=form.querySelector('#fb-app'),msgEl=form.querySelector('#fb-mensagem');
  var defaultPlaceholder=msgEl?msgEl.placeholder:'';
  function syncIdea(){
    var idea=tipoEl&&tipoEl.value==='Ideia de novo app';
    if(idea&&appEl)appEl.value='Novo app (ideia)';
    if(msgEl)msgEl.placeholder=idea?'Qual é a ideia? Que problema ela resolve, quem usaria e em que situação? Conte o uso principal que você imagina.':defaultPlaceholder;
  }
  if(tipoEl)tipoEl.addEventListener('change',syncIdea);
  if(appEl)appEl.addEventListener('change',function(){if(appEl.value==='Novo app (ideia)'&&tipoEl){tipoEl.value='Ideia de novo app';syncIdea();}});
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    var get=function(id){var el=form.querySelector('#'+id);return el?el.value.trim():'';};
    var nome=get('fb-nome'),app=get('fb-app'),sistema=get('fb-sistema'),tipo=get('fb-tipo'),msg=get('fb-mensagem');
    if(!msg){var ta=form.querySelector('#fb-mensagem');if(ta)ta.focus();return;}
    var subject='[KMZ] '+tipo+' \u2014 '+app;
    var lines=['Tipo: '+tipo,'Aplicativo: '+app,'Sistema: '+sistema];
    if(nome)lines.push('Nome: '+nome);
    lines.push('','Mensagem:',msg,'','\u2014 Enviado pelo formul\u00e1rio de feedback do site KMZ');
    var body=lines.join('\n'),to='kmzsuportt1@gmail.com';
    var fb=form.querySelector('[data-feedback-status]');
    if(action==='copy'){
      var text='Para: '+to+'\nAssunto: '+subject+'\n\n'+body;
      try{await navigator.clipboard.writeText(text);if(fb)fb.textContent='Mensagem copiada \u2014 cole no seu e-mail e envie para '+to+'.';}
      catch(err){
        var area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();
        var ok=false;try{ok=document.execCommand('copy');}catch(_){}area.remove();
        if(fb)fb.textContent=ok?'Mensagem copiada \u2014 cole no seu e-mail e envie para '+to+'.':'N\u00e3o foi poss\u00edvel copiar automaticamente; use Abrir no Gmail.';
      }
      return;
    }
    if(action==='mailapp'){
      window.location.href='mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      if(fb)fb.textContent='Seu aplicativo de e-mail deve abrir com a mensagem pronta \u2014 confira e envie por l\u00e1. Nada foi enviado automaticamente.';
      return;
    }
    var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    var opened=window.open(gmail,'_blank','noopener');
    if(!opened)window.location.href=gmail;
    if(fb)fb.textContent='Gmail aberto com a mensagem pronta \u2014 confira e envie por l\u00e1. Nada foi enviado automaticamente.';
  });
})();
(function(){
  // PWA: registra service worker e sugere instalar (dispensável por 14 dias)
  var script=document.currentScript||document.querySelector('script[src*="assets/js/main.js"]');
  var base='';
  if(script){var src=script.getAttribute('src')||'';var i=src.indexOf('assets/js/main.js');if(i>0)base=src.slice(0,i);}
  if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register(base+'sw.js').catch(function(){});});}
  var standalone=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  if(standalone)return;
  var KEY='kmz-pwa-dismissed-at';
  try{var at=+localStorage.getItem(KEY)||0;if(at&&Date.now()-at<14*24*60*60*1000)return;}catch(e){}
  var deferred=null,banner=null;
  function dismiss(){try{localStorage.setItem(KEY,String(Date.now()));}catch(e){}if(banner)banner.remove();}
  function show(html,canInstall){
    if(banner)return;
    banner=document.createElement('div');banner.className='pwa-banner';banner.setAttribute('role','region');banner.setAttribute('aria-label','Instalar o site KMZ como aplicativo');
    banner.innerHTML='<img src="'+base+'assets/img/icon.svg" alt="" width="40" height="40"><div class="pwa-text"><strong>Instalar a KMZ</strong><span>'+html+'</span></div>'+(canInstall?'<button type="button" class="btn primary pwa-install">Instalar</button>':'')+'<button type="button" class="pwa-close" aria-label="Agora não">Agora não</button>';
    document.body.appendChild(banner);
    banner.querySelector('.pwa-close').addEventListener('click',dismiss);
    var btn=banner.querySelector('.pwa-install');
    if(btn)btn.addEventListener('click',function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(c){deferred=null;if(c&&c.outcome==='accepted'){if(banner)banner.remove();}else dismiss();});});
  }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;show('Acesse os apps KMZ direto da tela inicial, como um aplicativo.',true);});
  window.addEventListener('appinstalled',function(){if(banner)banner.remove();});
  var ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua)&&/Safari/i.test(ua)&&!/CriOS|FxiOS/i.test(ua)){
    setTimeout(function(){show('Toque em Compartilhar e depois em “Adicionar à Tela de Início”.',false);},1200);
  }
})();


(function(){
  // Compartilhar, copiar link e busca de apps — sem rastreamento
  function feedback(btn,msg){var s=btn.parentElement&&btn.parentElement.querySelector('[data-share-feedback]');if(s)s.textContent=msg;}
  document.querySelectorAll('[data-share]').forEach(function(btn){btn.addEventListener('click',async function(){
    var data={title:btn.dataset.shareTitle||document.title,text:btn.dataset.shareText||'Conheça os apps KMZ',url:btn.dataset.shareUrl||location.href};
    try{if(navigator.share){await navigator.share(data);feedback(btn,'Compartilhado.');}else{await navigator.clipboard.writeText(data.url);feedback(btn,'Link copiado.');}}
    catch(e){if(e&&e.name!=='AbortError')feedback(btn,'Não foi possível compartilhar agora.');}
  });});
  document.querySelectorAll('[data-copy-link]').forEach(function(btn){btn.addEventListener('click',async function(){
    try{await navigator.clipboard.writeText(btn.dataset.copyLink||location.href);feedback(btn,'Link copiado.');}
    catch(e){feedback(btn,'Não foi possível copiar automaticamente.');}
  });});
  var input=document.querySelector('[data-app-search]');
  if(input){var cards=[...document.querySelectorAll('[data-search]')];var empty=document.querySelector('[data-search-empty]');
    var norm=function(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();};
    input.addEventListener('input',function(){var q=norm(input.value.trim());var visible=0;
      cards.forEach(function(card){var show=!q||norm(card.dataset.search).includes(q);card.hidden=!show;if(show)visible++;});
      if(empty)empty.hidden=visible!==0;
    });}
})();

(function(){
  // Cronômetro de lançamento: nenhum link de download é exposto antes da data.
  document.querySelectorAll('[data-countdown]').forEach(function(box){
    var target=Date.parse(box.dataset.target);
    var days=box.querySelector('[data-countdown-days]'),hours=box.querySelector('[data-countdown-hours]'),minutes=box.querySelector('[data-countdown-minutes]'),seconds=box.querySelector('[data-countdown-seconds]'),status=box.querySelector('[data-countdown-status]');
    if(!target||!days||!hours||!minutes||!seconds)return;
    function pad(n){return String(n).padStart(2,'0');}
    function tick(){
      var diff=target-Date.now();
      if(diff<=0){
        days.textContent='00';hours.textContent='00';minutes.textContent='00';seconds.textContent='00';
        if(status)status.textContent='Chegou a hora do lançamento. Atualize esta página para acessar o download oficial.';
        box.classList.add('is-live');return false;
      }
      var total=Math.floor(diff/1000);
      days.textContent=pad(Math.floor(total/86400));
      hours.textContent=pad(Math.floor(total%86400/3600));
      minutes.textContent=pad(Math.floor(total%3600/60));
      seconds.textContent=pad(total%60);
      return true;
    }
    if(tick()){var timer=setInterval(function(){if(!tick())clearInterval(timer);},1000);}
  });
})();
