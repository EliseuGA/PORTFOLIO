(function(){
  const still=()=>document.documentElement.classList.contains('no-motion');
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

  /* paralaxe do topo */
  const hero=$('.hero');
  if(hero) hero.addEventListener('pointermove',e=>{
    if(still()||e.pointerType!=='mouse') return;
    hero.style.setProperty('--px',((e.clientX/innerWidth-.5)*16)+'px');
    hero.style.setProperty('--py',((e.clientY/innerHeight-.5)*12)+'px');
  });

  /* claquetes batem quando entram na tela */
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return;
    const i=$$('.clap').indexOf(e.target);
    setTimeout(()=>e.target.classList.add('shut'),350+i*260); io.unobserve(e.target);
  }),{threshold:.5});
  $$('.clap').forEach(c=>io.observe(c));

  /* vídeo do campo só roda quando visível */
  const v=$('#campoVideo');
  if(v) new IntersectionObserver(es=>{
    if(es[0].isIntersecting && !still()) v.play().catch(()=>{}); else v.pause();
  }).observe(v);

  /* FAQ em formato de conversa */
  const list=$('.faq-list');
  if(list){
    const w=document.createElement('div'); w.className='msn';
    w.innerHTML='<div class="msn-bar"><span>eliseu. (online)</span><em aria-hidden="true">_□×</em></div><div class="msn-main"><div class="msn-side"><img src="img/cadeirante_confuso.webp" alt=""><p class="on">● online</p><button type="button">Chamar atenção</button></div><div class="msn-log" role="log" aria-live="polite"></div></div>';
    list.before(w); w.appendChild(list);
    const log=w.querySelector('.msn-log');
    const say=(cls,html)=>{const m=document.createElement('div');m.className='msg '+cls;m.innerHTML=html;log.appendChild(m);log.scrollTo({top:log.scrollHeight,behavior:still()?'auto':'smooth'});return m;};
    const en=()=>document.documentElement.lang.startsWith('en');
    say('eli','E aí! Escolhe uma pergunta aqui embaixo que eu respondo.').dataset.hi='1';
    w.querySelector('.msn-side button').addEventListener('click',()=>{
      w.classList.remove('nudge'); void w.offsetWidth; if(!still()) w.classList.add('nudge');
      say('eli',en()?'You got my attention. Ask away!':'Opa, tô aqui! Manda.');
    });
    let busy=false;
    list.querySelectorAll('.fq-q').forEach(b=>b.addEventListener('click',()=>{
      if(busy) return; busy=true;
      const item=b.closest('.fq'); item.classList.add('asked');
      say('me',b.querySelector('[data-i18n]').innerHTML);
      const t=say('eli typing','•••');
      setTimeout(()=>{t.remove();say('eli',item.querySelector('.fq-a p').innerHTML);busy=false;},still()?0:750);
    }));
    new MutationObserver(()=>{const hi=log.querySelector('[data-hi]'); if(hi) hi.textContent=en()?'Hey! Pick a question below and I will answer.':'E aí! Escolhe uma pergunta aqui embaixo que eu respondo.';})
      .observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }

  /* o site é uma timeline */
  const parts=[['#inicio','INÍCIO','#FF5800'],['#trabalhos','INVENTÁRIO','#C2A06E'],['.workflow','PROCESSO','#7fb2ff'],['.process','PROTOCOLO','#FFF1E4'],['#servicos','GAVETA','#EFDCA9'],['.testimonials','CARTAS','#d9c7a8'],['#sobre','FICHA','#e0664a'],['.faq','CHAT','#9dbb8b'],['#contato','BRIEFING','#f0b25c']].filter(p=>$(p[0]));
  const bar=document.createElement('nav'); bar.className='nle'; bar.setAttribute('aria-label','Linha do tempo do site');
  bar.innerHTML='<div class="nle-tc">00:00:00:00</div><div class="nle-track">'+parts.map(p=>`<button type="button" class="nle-clip" style="--c:${p[2]}">${p[1]}</button>`).join('')+'<i class="nle-head"></i></div>';
  document.body.appendChild(bar);
  const clips=[...bar.querySelectorAll('.nle-clip')], head=bar.querySelector('.nle-head'), tc=bar.querySelector('.nle-tc'), track=bar.querySelector('.nle-track');
  clips.forEach((c,i)=>c.addEventListener('click',()=>$(parts[i][0]).scrollIntoView({behavior:still()?'auto':'smooth'})));
  let queued=false;
  function paint(){
    queued=false;
    let cur=0; parts.forEach((p,i)=>{if($(p[0]).getBoundingClientRect().top<innerHeight*.4) cur=i;});
    const r=$(parts[cur][0]).getBoundingClientRect(), f=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height)));
    clips.forEach((c,i)=>{c.style.flex='1 1 0';c.classList.toggle('on',i===cur)});
    const c=clips[cur]; head.style.left=(c.offsetLeft+c.offsetWidth*f)+'px';
    const fr=Math.round(scrollY/4), s=Math.floor(fr/30), z=n=>String(n).padStart(2,'0');
    tc.textContent=`00:${z(Math.floor(s/60))}:${z(s%60)}:${z(fr%30)}`;
  }
  const ask=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
  addEventListener('scroll',ask,{passive:true}); addEventListener('resize',ask); paint();
})();
