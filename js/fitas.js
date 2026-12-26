/* =========================================================
   FITAS DO ARQUIVO: prateleira de clientes e capítulo de cada um.
   Os dados ficam em clientes.js. Aqui não há nome de cliente nenhum.
========================================================= */
Object.assign(translations.pt, {
  'fitas.eyebrow':'REF: EL-C00 · CLIENTES', 'fitas.title':'Fitas do arquivo',
  'fitas.sub':'Cada fita guarda os vídeos de um cliente, e uma delas é do meu próprio canal. Escolha uma e coloque no videocassete.',
  'fitas.pendente':'PENDENTE', 'fitas.virgem':'sua fita aqui', 'fitas.vazio':'INSIRA UMA FITA',
  'fitas.convite':'PROTOCOLAR BRIEFING', 'fitas.board':'PRATELEIRA', 'nle.fitas':'FITAS',
  'fitas.video':'vídeo', 'fitas.videos':'vídeos',
  'cap.voltar':'voltar à prateleira', 'cap.voltarCurto':'fitas', 'cap.brief':'Protocolar briefing', 'cap.briefCurto':'Briefing',
  'cap.autoral':'PROJETO AUTORAL', 'cap.pausar':'Pausar', 'cap.tocar':'Tocar', 'cap.trecho':'TRECHO DE', 'cap.semSom':'sem som', 'cap.flashes':'Este trecho tem flashes. Só toca se você der play.', 'cap.inteiro':'Assistir inteiro',
  'cap.naFita':'Também nesta fita', 'cap.nova':'abre em outra aba', 'cap.precisava':'O QUE PRECISAVA', 'cap.decidi':'O QUE DECIDI', 'cap.mudou':'O QUE MUDOU',
  'cap.papel':'MEU PAPEL', 'cap.tipo':'ESCOPO', 'cap.ano':'ANO', 'cap.link':'CANAL', 'cap.visitar':'Visitar', 'cap.proxima':'PRÓXIMA FITA',
  'cap.falta':'Falta escrever nesta fita:', 'cap.f.frase':'frase', 'cap.f.ficha':'ficha', 'cap.f.papel':'papel', 'cap.mov':'Acessibilidade e animações', 'cap.lang':'Switch to English'
});
Object.assign(translations.en, {
  'fitas.eyebrow':'REF: EL-C00 · CLIENTS', 'fitas.title':'Tapes from the archive',
  'fitas.sub':'Each tape holds one client\'s videos, and one is from my own channel. Pick one and put it in the VCR.',
  'fitas.pendente':'PENDING', 'fitas.virgem':'your tape here', 'fitas.vazio':'INSERT A TAPE',
  'fitas.convite':'FILE A BRIEFING', 'fitas.board':'SHELF', 'nle.fitas':'TAPES',
  'fitas.video':'video', 'fitas.videos':'videos',
  'cap.voltar':'back to the shelf', 'cap.voltarCurto':'tapes', 'cap.brief':'File a briefing', 'cap.briefCurto':'Briefing',
  'cap.autoral':'PERSONAL PROJECT', 'cap.pausar':'Pause', 'cap.tocar':'Play', 'cap.trecho':'CLIP FROM', 'cap.semSom':'no sound', 'cap.flashes':'This clip contains flashes. It only plays if you press play.', 'cap.inteiro':'Watch in full',
  'cap.naFita':'Also on this tape', 'cap.nova':'opens in a new tab', 'cap.precisava':'WHAT WAS NEEDED', 'cap.decidi':'WHAT I DECIDED', 'cap.mudou':'WHAT CHANGED',
  'cap.papel':'MY ROLE', 'cap.tipo':'SCOPE', 'cap.ano':'YEAR', 'cap.link':'CHANNEL', 'cap.visitar':'Visit', 'cap.proxima':'NEXT TAPE',
  'cap.falta':'Still to be written for this tape:', 'cap.f.frase':'phrase', 'cap.f.ficha':'project notes', 'cap.f.papel':'role', 'cap.mov':'Accessibility and motion', 'cap.lang':'Mudar para português'
});

(function(){
  const estante = document.querySelector('#clientes .estante');
  if(!estante || typeof CLIENTES === 'undefined') return;
  const POR_PRATELEIRA = 8;
  const andarVcr = estante.querySelector('.andar-vcr');
  const visor1 = estante.querySelector('.visor-1'), visor2 = estante.querySelector('.visor-2');
  const tr = k => translations[currentLang][k];

  /* variação fixa por slug: a mesma fita tem sempre a mesma largura e inclinação */
  function semente(slug, sal){
    let h = 7 + sal * 131;
    for(const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return (h % 1000) / 999 * 2 - 1;              /* -1 a 1 */
  }
  /* texto sobre a cor do cliente: tinta e creme do site; se nenhum chegar a 4,5:1, preto ou branco puro (um dos dois sempre chega) */
  function tinta(hex){
    const [r,g,b] = [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=> v<=.03928 ? v/12.92 : ((v+.055)/1.055)**2.4);
    const L = .2126*r + .7152*g + .0722*b + .05;
    return L/.0565 >= 4.5 ? '#17130F' : .975/L >= 4.5 ? '#FBF6EA' : L/.05 > 1.05/L ? '#000000' : '#FFFFFF';
  }
  const texto = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* largura do nome em "em" da Anton: o CSS usa para o nome sempre caber na etiqueta */
  const regua = document.createElement('canvas').getContext('2d');
  function larguraEm(nome){
    regua.font = '100px Anton, Impact, sans-serif';
    return Math.max(3.4, regua.measureText(nome.toUpperCase()).width/100 + .1).toFixed(2);
  }
  const estiloDe = (slug, accent, nome) => `--dw:${Math.round(semente(slug,1)*8)}px;--r:${(semente(slug,2)*2).toFixed(2)}deg;--n:${larguraEm(nome)};--acento:${accent};--tinta:${tinta(accent)}`;
  const faltaMaterial = c => !!c.pendente && !(c.filme && c.filme.src);
  const tipoDe = c => (c.tipo && (c.tipo[currentLang] || c.tipo.pt)) || '';
  /* sem tipo nem ano, o visor conta quantos vídeos há na fita */
  function linhaDe(c){
    const n = (c.pecas || []).length;
    return [tipoDe(c), c.ano].filter(Boolean).join(' · ') || (n ? `${n} ${tr(n===1 ? 'fitas.video' : 'fitas.videos')}` : '');
  }
  function corpo({codigo, nome, nota, etiqueta, pendente}){
    return `<span class="fita-3d" aria-hidden="true">
          <span class="f-lado f-esq"></span><span class="f-lado f-dir"></span><span class="f-topo"></span>
          <span class="f-frente"><span class="selo">
            <span class="selo-cod">${texto(codigo)}</span>
            ${etiqueta ? `<img class="selo-img" src="${etiqueta}" alt="">` : `<span class="selo-nome">${texto(nome)}</span>`}
            ${nota ? `<span class="selo-nota">${texto(nota)}</span>` : ''}
            ${pendente ? `<span class="selo-pend">${tr('fitas.pendente')}</span>` : ''}
          </span></span>
        </span>`;
  }
  function lombada({slug, href, rotulo, codigo, nome, nota, accent, etiqueta, pendente, virgem, l1, l2}){
    return `<li class="fita${virgem?' fita-virgem':''}" style="${estiloDe(slug, accent, nome)}">
      <a href="${href}" ${virgem ? '' : `data-slug="${texto(slug)}"`} aria-label="${texto(rotulo)}" data-l1="${texto(l1)}" data-l2="${texto(l2)}">
        ${corpo({codigo, nome, nota, etiqueta, pendente})}
      </a></li>`;
  }

  function montar(){
    const fitas = CLIENTES.map(c=>{
      const linha = linhaDe(c), pend = faltaMaterial(c);
      return lombada({slug:c.slug, href:`?fita=${encodeURIComponent(c.slug)}`,
        rotulo:[c.nome, linha, c.autoral && tr('cap.autoral').toLowerCase(), pend && tr('fitas.pendente').toLowerCase()].filter(Boolean).join(', '),
        codigo:c.codigo, nome:c.nome, nota:tipoDe(c) || linha, accent:c.accent, etiqueta:c.etiqueta, pendente:pend,
        l1:c.nome, l2:linha || '--:--'});
    });
    fitas.push(lombada({slug:'virgem', href:'#contato', rotulo:tr('fitas.virgem'), codigo:'T-120', nome:tr('fitas.virgem'),
      accent:'#FBF6EA', virgem:true, l1:tr('fitas.virgem'), l2:tr('fitas.convite')}));

    estante.querySelectorAll('.andar-fitas').forEach(a=>a.remove());
    /* a fita virgem não conta no limite: 8 clientes + ela cabem num andar */
    const andares = Math.max(1, Math.ceil(CLIENTES.length / POR_PRATELEIRA));
    for(let i=0;i<andares;i++){
      const fim = i===andares-1 ? fitas.length : (i+1)*POR_PRATELEIRA;
      const andar = document.createElement('div');
      andar.className = 'andar andar-fitas';
      andar.innerHTML = `<div class="trilho"><ul class="prateleira" role="list">${fitas.slice(i*POR_PRATELEIRA, fim).join('')}</ul></div>
        <div class="tabua" aria-hidden="true"><span class="tabua-etq">${tr('fitas.board')} ${String(i+1).padStart(2,'0')}</span></div>`;
      estante.insertBefore(andar, andarVcr);
    }
    mostrar(null);
  }

  /* o visor do videocassete conta o que há na fita, antes do clique */
  function mostrar(a){
    visor1.textContent = a ? a.dataset.l1 : tr('fitas.vazio');
    visor2.textContent = a ? a.dataset.l2 : '--:--';
  }
  const fitaDe = e => e.target.closest && e.target.closest('.fita a');
  estante.addEventListener('pointerover', e=>{ const a = fitaDe(e); if(a) mostrar(a); });
  estante.addEventListener('pointerout', e=>{ if(fitaDe(e) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.fita a'))) mostrar(fitaDe({target:document.activeElement})); });
  estante.addEventListener('focusin', e=>{ const a = fitaDe(e); if(a) mostrar(a); });
  estante.addEventListener('focusout', ()=> mostrar(null));

  /* a virgem nasce depois do script.js, que já ligou a rolagem suave dos outros links */
  estante.addEventListener('click', e=>{
    const a = fitaDe(e);
    if(!a || a.getAttribute('href') !== '#contato') return;
    e.preventDefault();
    document.getElementById('contato').scrollIntoView({behavior: motionOK() ? 'smooth' : 'auto'});
  });

  /* =======================================================
     CAPÍTULO: ?fita=slug abre por cima da página, que fica parada
     no mesmo ponto de rolagem. history.state.prof conta quantos
     passos faltam até a prateleira (sem ele, a pessoa veio por link direto).
  ======================================================= */
  const cap = document.createElement('div');
  cap.id = 'capitulo'; cap.className = 'cap'; cap.hidden = true;
  cap.setAttribute('role','dialog'); cap.setAttribute('aria-modal','true'); cap.setAttribute('aria-labelledby','capTitulo');
  document.body.appendChild(cap);
  const aviso = document.getElementById('a11yPanel');   /* o aviso de flashes continua valendo por cima */
  const tituloSite = document.title;
  let aberto = null, presos = [], tocavam = [], pausadoPelaPessoa = false, naTela = true;

  const poster = src => 'img/previa/' + src.split('/').pop().replace(/\.mp4$/,'').replace(/ /g,'_') + '.webp';
  const linkDe = p => p.yt ? 'https://youtu.be/' + encodeURIComponent(p.yt) : p.src;
  const doIdioma = o => (o && (o[currentLang] || o.pt)) || '';
  const externo = (href, dentro, classe) => `<a class="${classe}" href="${texto(href)}" target="_blank" rel="noopener">${dentro}<span class="so-leitor"> (${tr('cap.nova')})</span></a>`;

  function filmeHTML(c){
    const f = c.filme;
    if(!f || !f.src) return '';
    const origem = (c.pecas || []).find(p=>p.loop);
    const [w,h] = (f.proporcao || '16/9').split('/').map(Number);
    return `<div class="cap-tv${h>w?' cap-tv-alta':''}" style="--w:${w};--h2:${h}">
      ${f.flashes ? `<p class="cap-flashes" id="capFlashes">${tr('cap.flashes')}</p>` : ''}
      <div class="cap-tela"><video class="cap-filme" muted loop playsinline preload="none" width="${w*80}" height="${h*80}" poster="${texto(f.poster||'')}" aria-label="${texto(`${tr('cap.trecho').toLowerCase()} ${origem ? origem.titulo : c.nome}, ${tr('cap.semSom')}`)}"></video></div>
      <div class="cap-tv-base">
        <button type="button" class="cap-play" data-acao="play"${f.flashes ? ' aria-describedby="capFlashes"' : ''}></button>
        ${origem ? `<p class="cap-origem"><span>${tr('cap.trecho')}</span> <b>${texto(origem.titulo)}</b></p>${externo(linkDe(origem), tr('cap.inteiro'), 'cap-inteiro')}` : ''}
      </div></div>`;
  }

  function textoHTML(c){
    const frase = doIdioma(c.frase);
    const ficha = ['precisava','decidi','mudou'].map(k=>[k, doIdioma(c.ficha && c.ficha[k])]).filter(x=>x[1]);
    const falta = c.pendente ? [!frase && 'frase', ficha.length<3 && 'ficha', !(c.papel||[]).length && 'papel'].filter(Boolean) : [];
    return (frase || ficha.length ? `<div class="cap-texto">
        ${frase ? `<p class="cap-frase">${texto(frase)}</p>` : ''}
        ${ficha.length ? `<dl class="cap-ficha">${ficha.map(([k,v])=>`<div><dt>${tr('cap.'+k)}</dt><dd>${texto(v)}</dd></div>`).join('')}</dl>` : ''}
      </div>` : '') + (falta.length ? `<p class="cap-falta"><b>${tr('fitas.pendente')}</b> ${tr('cap.falta')} ${falta.map(k=>tr('cap.f.'+k)).join(', ')}.</p>` : '');
  }

  function pecasHTML(c){
    const resto = (c.pecas || []).filter(p=>!p.loop);
    const links = resto.filter(p=>p.yt), curtos = resto.filter(p=>!p.yt && /\.mp4$/i.test(p.src||'')), fotos = resto.filter(p=>!p.yt && !/\.mp4$/i.test(p.src||''));
    if(!resto.length) return '';
    let n = 1;
    const num = () => String(++n).padStart(2,'0');
    return `<section class="cap-pecas"><h3>${tr('cap.naFita')}</h3>
      ${links.length ? `<ol class="encarte">${links.map(p=>`<li>${externo(linkDe(p), `<span class="enc-n" aria-hidden="true">${num()}</span><span class="enc-t">${texto(p.titulo)}</span><span class="enc-img"><img src="https://img.youtube.com/vi/${encodeURIComponent(p.yt)}/hqdefault.jpg" width="480" height="360" loading="lazy" alt=""></span>`, 'enc')}</li>`).join('')}</ol>` : ''}
      ${curtos.length ? `<ul class="curtos" role="list">${curtos.map(p=>`<li><video controls playsinline preload="none" width="270" height="480" poster="${texto(p.poster || poster(p.src))}" src="${texto(p.src)}" aria-label="${texto(p.titulo)}"></video><p><span aria-hidden="true">${num()}</span> ${texto(p.titulo)}</p></li>`).join('')}</ul>` : ''}
      ${fotos.length ? `<ul class="${c.layout==='tirinha' ? 'tirinha' : 'mosaico'}" role="list">${fotos.map(p=>`<li><img src="${texto(p.src)}" alt="${texto(doIdioma(p.alt))}" width="${p.formato==='alto'?900:p.formato==='quadrado'?1000:1600}" height="${p.formato==='alto'?1600:p.formato==='quadrado'?1000:900}" loading="lazy">${p.tempo ? `<span>${texto(p.tempo)}</span>` : ''}</li>`).join('')}</ul>` : ''}
    </section>`;
  }

  function creditosHTML(c){
    const l = [['papel', (c.papel||[]).map(texto).join(', ')], ['tipo', texto(tipoDe(c))], ['ano', c.ano], ['link', c.link && externo(c.link, tr('cap.visitar'), 'cap-link')]].filter(x=>x[1]);
    return l.length ? `<dl class="cap-creditos">${l.map(([k,v])=>`<div><dt>${tr('cap.'+k)}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
  }

  function pintar(c){
    const prox = CLIENTES[(CLIENTES.indexOf(c)+1) % CLIENTES.length];
    cap.setAttribute('style', estiloDe(c.slug, c.accent, c.nome));
    cap.innerHTML = `<header class="cap-barra">
        <button type="button" data-acao="voltar"><span aria-hidden="true">←</span> <span class="lg">${tr('cap.voltar')}</span><span class="pq">${tr('cap.voltarCurto')}</span></button>
        <span class="cap-marca">eliseu.</span>
        <span class="cap-util">
          <button type="button" data-acao="mov" aria-label="${tr('cap.mov')}" title="${tr('cap.mov')}">◐</button>
          <button type="button" data-acao="lang" aria-label="${tr('cap.lang')}">${currentLang==='pt'?'EN':'PT'}</button>
          <a href="#contato" class="cap-cta" data-acao="brief"><span class="lg">${tr('cap.brief')}</span><span class="pq">${tr('cap.briefCurto')}</span></a>
        </span>
      </header>
      <div class="cap-topo"><div class="etq">
        <span class="etq-cod" aria-hidden="true">${texto(c.codigo)}</span>
        <h2 id="capTitulo" tabindex="-1">${c.etiqueta ? `<img src="${texto(c.etiqueta)}" alt="${texto(c.nome)}">` : texto(c.nome)}</h2>
        ${linhaDe(c) ? `<p class="etq-nota">${texto(linhaDe(c))}</p>` : ''}
        ${c.autoral ? `<span class="etq-autoral">${tr('cap.autoral')}</span>` : ''}
      </div></div>
      ${filmeHTML(c)}${textoHTML(c)}${pecasHTML(c)}${creditosHTML(c)}
      ${prox !== c ? `<a class="cap-prox" href="?fita=${encodeURIComponent(prox.slug)}" data-slug="${texto(prox.slug)}" style="${estiloDe(prox.slug, prox.accent, prox.nome)}">
        <span class="prox-txt"><span class="prox-rot">${tr('cap.proxima')}</span> <span class="prox-nome">${texto(prox.nome)}</span></span>
        <span class="prox-fita">${corpo({codigo:prox.codigo, nome:prox.nome, nota:tipoDe(prox) || linhaDe(prox), etiqueta:prox.etiqueta})}</span></a>` : ''}`;
  }

  /* ---- filme ---- */
  const filme = () => cap.querySelector('.cap-filme');
  function botaoPlay(){
    const v = filme(), b = cap.querySelector('.cap-play');
    if(!v || !b) return;
    v.parentNode.classList.toggle('parada', v.paused);
    b.innerHTML = v.paused ? '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0l9 5-9 5z"/></svg>' : '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0h3v10H1zM6 0h3v10H6z"/></svg>';
    b.append(tr(v.paused ? 'cap.tocar' : 'cap.pausar'));
  }
  /* toca só se: animações ligadas, visível, aba ativa e a pessoa não pausou */
  function acertarFilme(){
    const v = filme();
    if(!v) return;
    if(motionOK() && naTela && !document.hidden && !pausadoPelaPessoa) v.play().catch(()=>{});
    else v.pause();
  }
  const olho = new IntersectionObserver(es=>{ naTela = es[es.length-1].intersectionRatio >= .16; if(!pausadoPelaPessoa && (motionOK() || !naTela)) acertarFilme(); }, {root:cap, threshold:[0,.16,.17]});
  function ligarFilme(c){
    const v = filme();
    olho.disconnect();
    if(!v) return;
    v.muted = true; v.src = c.filme.src; naTela = true; pausadoPelaPessoa = !!c.filme.flashes;
    v.addEventListener('play', botaoPlay); v.addEventListener('pause', botaoPlay);
    olho.observe(v); botaoPlay(); acertarFilme();
  }
  function soltarVideos(){
    olho.disconnect();
    cap.querySelectorAll('video').forEach(v=>{ v.pause(); v.removeAttribute('src'); v.load(); });
  }

  /* =======================================================
     MOVIMENTO. Tudo em transform e opacity. Os clones voam numa camada
     própria (voo); a página e o capítulo de verdade já estão no lugar final,
     então fim() pode cortar qualquer transição no meio sem estragar nada.
  ======================================================= */
  const voo = document.createElement('div');
  voo.className = 'voo'; voo.inert = true;
  document.body.appendChild(voo);
  const CURVA = 'cubic-bezier(.65,0,.35,1)', SAIDA = 'cubic-bezier(.2,.7,.2,1)';
  let anims = [], timers = [], desfazer = [], ocupado = false, carregando = true, destino = null;

  function anima(el, quadros, op){ const a = el.animate(quadros, {fill:'both', ...op}); anims.push(a); return a; }
  const depois = (ms, f) => timers.push(setTimeout(f, ms));
  function esconder(el){ el.style.opacity = '0'; desfazer.push(()=> el.style.opacity = ''); }
  function fim(){
    ocupado = false; destino = null;
    timers.forEach(clearTimeout); desfazer.forEach(f=>f()); anims.forEach(a=>a.cancel());
    timers = []; desfazer = []; anims = []; voo.textContent = '';
  }
  const centro = el => { const r = el.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height/2, h:r.height, larg:r.width}; };
  const mover = (x, y, z, r, s) => `translate3d(${x}px,${y}px,${z}px) rotate(${r}deg) scale(${s})`;
  const deitada = () => innerWidth < 600;
  const liDe = slug => { const a = estante.querySelector(`a[data-slug="${CSS.escape(slug)}"]`); return a && a.parentNode; };
  const naVista = c => c.y > 60 && c.y < innerHeight - 20;

  /* cópia de um elemento na camada de voo, exatamente sobre o original */
  function clonar(el, c, estilo){
    const k = el.cloneNode(true);
    k.removeAttribute('id'); k.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    k.style.cssText = `${estilo};position:absolute;margin:0;width:${el.offsetWidth}px;height:${el.offsetHeight}px;left:${c.x-el.offsetWidth/2}px;top:${c.y-el.offsetHeight/2}px`;
    voo.appendChild(k);
    return k;
  }
  function clonarFita(li){
    const cs = getComputedStyle(li), t = li.closest('.trilho').getBoundingClientRect();
    voo.style.perspectiveOrigin = `${t.left+t.width/2}px ${t.top-t.height*.2}px`;   /* mesma câmera da prateleira */
    return clonar(li, centro(li), li.getAttribute('style') + ['--h','--w','--prof'].map(v=>`;${v}:${cs.getPropertyValue(v)}`).join(''));
  }
  /* de onde a etiqueta parte quando não passa pelo videocassete */
  const origem = li => ({...centro(li), w:Math.max(li.offsetWidth, li.offsetHeight), rot:deitada() ? 0 : 90, li, ms:430});
  /* boca do videocassete, se couber na tela, e o tamanho da fita dentro dela */
  function boca(li){
    const b = centro(estante.querySelector('.vcr-boca'));
    if(b.y - b.h < 60 || b.y + b.h > innerHeight) return null;
    const longo = Math.max(li.offsetWidth, li.offsetHeight), curto = Math.min(li.offsetWidth, li.offsetHeight);
    const s = Math.min(b.h*.92/curto, b.larg*.9/longo);
    return {...b, s, w:longo*s, rot:0, giro:deitada() ? 0 : -90};
  }
  const abrirTampa = ms => anima(estante.querySelector('.vcr-tampa'), [{transform:'perspective(400px) rotateX(0deg)'},{transform:'perspective(400px) rotateX(-82deg)',offset:.35},{transform:'perspective(400px) rotateX(-82deg)',offset:.8},{transform:'perspective(400px) rotateX(0deg)'}], {duration:ms, easing:'ease-out'});

  /* inserir: a fita afunda, voa até o videocassete e a etiqueta sai de lá como título */
  function inserir(slug, li){
    fim(); ocupado = true; destino = slug;
    const c = CLIENTES.find(x=>x.slug === slug), b = boca(li);
    if(c.filme && c.filme.poster) new Image().src = c.filme.poster;
    if(!b){
      const toque = matchMedia('(hover:none)').matches;
      if(toque){ li.classList.add('puxada'); desfazer.push(()=>li.classList.remove('puxada')); }
      else anima(li, [{transform:'scale(1)'},{transform:'scale(.97)'}], {duration:90});
      return depois(toque ? 120 : 90, ()=>empurrar(slug, origem(li)));
    }
    const f = clonarFita(li), p = centro(li), dx = b.x-p.x, dy = b.y-p.y;
    f.classList.add('puxada'); depois(90, ()=>f.classList.remove('puxada'));
    esconder(li);
    anima(f, [
      {transform:mover(0,0,0,0,1), opacity:1},
      {transform:mover(0,0,0,0,.97), offset:.173, easing:CURVA},
      {transform:mover(dx,dy,0,b.giro,b.s), offset:.86, opacity:1, easing:'ease-in'},
      {transform:mover(dx,dy,-90,b.giro,b.s), opacity:0}
    ], {duration:520});
    abrirTampa(640);
    const faixa = voo.appendChild(document.createElement('div'));
    faixa.className = 'faixa';
    anima(faixa, [{transform:'translateY(-100%)'},{transform:'translateY(100vh)'}], {duration:200, delay:420});
    depois(520, ()=>empurrar(slug, {...b, ms:380, segue:true}));
  }
  /* ejetar: a etiqueta entra no videocassete e a fita volta ao lugar */
  function ejetar(etq, li){
    const p = centro(li), b = boca(li), alvo = b || origem(li), dx = alvo.x-etq.c.x, dy = alvo.y-etq.c.y;
    esconder(li);
    anima(etq.k, [{transform:mover(0,0,0,-4,1), opacity:1},{opacity:1, offset:.75},{transform:mover(dx,dy,0,alvo.rot,alvo.w/etq.k.offsetWidth), opacity:0}], {duration:b ? 200 : 420, easing:CURVA});
    const f = clonarFita(li);
    if(b){
      abrirTampa(400);
      anima(f, [{transform:mover(b.x-p.x,b.y-p.y,-60,b.giro,b.s), opacity:0},{opacity:1, offset:.2},{transform:mover(0,0,0,0,1), opacity:1}], {duration:270, delay:150, easing:CURVA});
    } else anima(f, [{opacity:0},{opacity:1}], {duration:110, delay:310});
    depois(420, fim);
  }
  /* a etiqueta grande sai de "de" e pousa no lugar do título */
  function voarEtiqueta(de){
    const e = cap.querySelector('.etq'), c = centro(e), k = clonar(e, c, cap.getAttribute('style'));
    esconder(e);
    anima(k, [{transform:mover(de.x-c.x, de.y-c.y, 0, de.rot, de.w/e.offsetWidth)},{transform:mover(0,0,0,-4,1)}], {duration:de.ms, easing:de.segue ? SAIDA : CURVA});
  }
  const pousar = () => anima(cap.querySelector('.etq'), [
    {transform:'translate(3vw,-13%) scale(1.17) rotate(9deg)', opacity:0},
    {transform:'translate(0,1%) scale(.965) rotate(-5deg)', opacity:1, offset:.48},
    {transform:'translate(0,0) scale(1.02) rotate(-4deg)', offset:.72},
    {transform:'translate(0,0) scale(1) rotate(-4deg)', opacity:1}], {duration:420, easing:'ease-out'});
  /* o conteúdo que sai fica num fantasma por cima, enquanto o novo já está montado embaixo */
  function fantasma(ms){
    const f = cap.cloneNode(false), topo = cap.scrollTop;
    ['id','role','aria-modal','aria-labelledby'].forEach(a=>f.removeAttribute(a));
    f.classList.add('cap-fantasma'); f.inert = true;
    f.append(...cap.childNodes);
    f.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    document.body.appendChild(f); f.scrollTop = topo;
    desfazer.push(()=>f.remove());
    anima(f, [{opacity:1},{opacity:0}], {duration:ms});
  }
  /* blocos abaixo da dobra acendem uma vez, quando chegam à tela */
  let apagados = [];
  const luz = new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return;
    luz.unobserve(e.target); e.target.style.opacity = '';
    if(motionOK()) e.target.animate([{opacity:.45, transform:'translateY(12px)'},{opacity:1, transform:'none'}], {duration:400, easing:'cubic-bezier(.16,1,.3,1)'});
  }), {root:cap, rootMargin:'0px 0px -6% 0px'});
  function acender(){ luz.disconnect(); apagados.forEach(b=>b.style.opacity = ''); apagados = []; }
  function revelar(){
    acender();
    apagados = [...cap.children].slice(2).filter(b=>b.offsetTop > cap.clientHeight);
    apagados.forEach(b=>{ b.style.opacity = '.45'; luz.observe(b); });
  }

  /* arquivamento: na primeira vista da sessão, as fitas caem na prateleira */
  const jaViu = () => { try{ return sessionStorage.getItem('cm-fitas-intro') === '1'; }catch(e){ return false; } };
  const marcarVista = () => { try{ sessionStorage.setItem('cm-fitas-intro','1'); }catch(e){} };
  let intro = jaViu() ? 'feita' : 'armada', caindo = [];
  const vigia = new IntersectionObserver(es=>{
    const e = es[es.length-1];
    if(intro !== 'armada' || !(e.intersectionRatio >= .3 || e.intersectionRect.height > innerHeight*.4)) return;
    vigia.disconnect(); marcarVista(); intro = 'tocando';
    caindo.forEach(a=>a.play());
    caindo[caindo.length-1].onfinish = ()=>{
      intro = 'feita'; caindo = [];
      estante.animate([{transform:'translateY(0)'},{transform:'translateY(2px)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:140});
    };
  }, {threshold:[0,.1,.2,.3,.5]});
  function encerrarIntro(){ if(intro === 'feita') return; intro = 'feita'; marcarVista(); vigia.disconnect(); caindo.forEach(a=>a.cancel()); caindo = []; }
  function armarIntro(){
    if(intro === 'tocando') encerrarIntro();
    if(intro !== 'armada' || !motionOK()) return;
    const lis = [...estante.querySelectorAll('.fita')], passo = Math.min(110, 1180/Math.max(1, lis.length-1)), ang = deitada() ? 3 : 8;
    caindo = lis.map((li,i)=>{
      const g = semente(i+'queda', 3) < 0 ? -ang : ang;
      const a = li.animate([{transform:`translate3d(0,-60px,120px) rotate(${g}deg)`, opacity:0},{opacity:1, offset:.4},{transform:'translate3d(0,0,0) rotate(0deg)', opacity:1}], {duration:220, delay:i*passo, easing:SAIDA, fill:'backwards'});
      a.pause(); return a;
    });
    vigia.disconnect(); vigia.observe(estante.querySelector('.trilho'));
  }
  estante.addEventListener('click', encerrarIntro, true);
  estante.addEventListener('focusin', encerrarIntro);

  /* a prateleira acompanha o mouse, até 4 graus; o laço para quando assenta */
  const mouse = matchMedia('(pointer:fine) and (min-width:1024px)');
  let alvo = [0,0], agora = [0,0], laco = 0, antes = 0;
  function inclinar(t){
    const k = 1 - Math.exp(-Math.min(64, t-antes)/52); antes = t;
    agora = agora.map((v,i)=> v + (alvo[i]-v)*k);
    const parou = agora.every((v,i)=> Math.abs(alvo[i]-v) < .02);
    if(parou) agora = [...alvo];
    const zero = !agora[0] && !agora[1];
    estante.querySelectorAll('.prateleira').forEach(p=> p.style.transform = zero ? '' : `rotateX(${agora[1].toFixed(2)}deg) rotateY(${agora[0].toFixed(2)}deg)`);
    laco = parou ? 0 : requestAnimationFrame(inclinar);
  }
  function mirar(x, y){ alvo = [x,y]; if(!laco){ antes = performance.now(); laco = requestAnimationFrame(inclinar); } }
  estante.addEventListener('pointermove', e=>{
    if(!mouse.matches || !motionOK() || aberto || ocupado) return;
    const r = estante.getBoundingClientRect();
    mirar(((e.clientX-r.left)/r.width*2-1)*4, (1-(e.clientY-r.top)/r.height*2)*1.5);
  });
  estante.addEventListener('pointerleave', ()=>{ if(laco || agora[0] || agora[1]) mirar(0,0); });

  /* ---- abrir, fechar, rotas ---- */
  /* trava o resto da página. Custa caro num celular lento, por isso só depois que a transição assenta */
  function prender(){
    if(!aberto) return;
    const soltos = [...document.body.children].filter(e=> e!==cap && e!==aviso && e!==voo && !e.inert && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName));
    soltos.forEach(e=> e.inert = true); presos.push(...soltos);
  }
  const assentar = () => { fim(); prender(); };
  /* a linha do tempo e outras peças nascem depois do link direto */
  new MutationObserver(()=>{ if(aberto && !ocupado) prender(); }).observe(document.body, {childList:true});
  function abrir(c, de){
    if(aberto === c) return;
    if(!(de && de.segue)) fim();
    const mexe = motionOK(), troca = !!aberto;
    if(troca){ soltarVideos(); acender(); fantasma(mexe ? 180 : 150); }
    else {
      encerrarIntro();
      const barra = innerWidth - document.documentElement.clientWidth;   /* a barra de rolagem some sem empurrar a página */
      if(barra > 0) document.body.style.paddingRight = barra + 'px';
      tocavam = [...document.querySelectorAll('video')].filter(v=>!v.paused);
      tocavam.forEach(v=>v.pause());
    }
    aberto = c;
    pintar(c);
    cap.hidden = false; cap.scrollTop = 0;
    document.documentElement.classList.add('cap-aberto');
    document.title = `${c.nome} · ${tr('fitas.title')} | eliseu.`;
    ligarFilme(c);
    cap.querySelector('#capTitulo').focus({preventScroll:true});
    ocupado = true;
    if(!mexe){ if(!troca) anima(cap, [{opacity:0},{opacity:1}], {duration:150}); prender(); return depois(150, assentar); }
    revelar();
    if(troca) [...cap.children].slice(1).forEach(b=>anima(b, [{opacity:0},{opacity:b.style.opacity || 1}], {duration:270, delay:180}));
    else if(!carregando) anima(cap, [{opacity:0},{opacity:1}], {duration:380});
    if(de){ if(de.li) esconder(de.li); voarEtiqueta(de); }
    else pousar();
    depois(troca ? 460 : de ? de.ms : 420, assentar);
  }
  function fechar(semFoco){
    if(!aberto) return;
    fim();
    const slug = aberto.slug, voa = motionOK() && !semFoco;
    let etq = null;
    if(voa){
      const e = cap.querySelector('.etq'), c = centro(e);
      c.y = Math.max(c.y, -c.h/2);                       /* rolou para longe: volta entrando por cima */
      etq = {c, k:clonar(e, c, cap.getAttribute('style'))};
      e.style.opacity = '0';
    }
    soltarVideos(); acender();
    fantasma(voa ? 260 : 150);
    aberto = null; cap.hidden = true; ocupado = true;
    presos.forEach(e=> e.inert = false); presos = [];
    document.documentElement.classList.remove('cap-aberto'); document.body.style.paddingRight = '';
    document.title = tituloSite;
    if(motionOK()) tocavam.forEach(v=>v.play().catch(()=>{}));
    tocavam = [];
    const li = !semFoco && liDe(slug);
    if(!li) return depois(260, fim);
    li.firstElementChild.focus({preventScroll:true});
    const r = li.getBoundingClientRect();
    if(r.bottom < 70 || r.top > innerHeight - 50) li.scrollIntoView({block:'center', behavior:'instant'});
    if(etq) ejetar(etq, li); else depois(150, fim);
  }
  function rota(de, semFoco){
    const slug = new URLSearchParams(location.search).get('fita');
    const c = slug && CLIENTES.find(x=>x.slug === slug);
    if(slug && !c) history.replaceState(null, '', location.pathname + location.hash);
    if(!c) return fechar(semFoco);
    /* avançar do navegador: a etiqueta sai da fita, se ela estiver na tela */
    const li = !de && !aberto && !carregando && liDe(slug);
    abrir(c, de || (li && naVista(centro(li)) ? origem(li) : null));
  }
  function empurrar(slug, de){
    destino = null;
    const prof = aberto ? (history.state && history.state.prof ? history.state.prof + 1 : 0) : 1;
    history.pushState({prof}, '', '?fita=' + encodeURIComponent(slug));
    rota(de);
  }
  function ir(slug, a){
    if(!motionOK()) return empurrar(slug);
    if(!aberto) return inserir(slug, a.parentNode);
    const f = a.querySelector('.prox-fita');
    empurrar(slug, {...centro(f), w:f.offsetHeight, rot:90, ms:450});
  }
  function voltar(){
    if(ocupado) return;
    const prof = history.state && history.state.prof;
    if(prof) history.go(-prof);
    else { history.pushState(null, '', location.pathname); rota(); }
  }
  addEventListener('popstate', ()=>rota());

  /* clique comum abre aqui; Ctrl, Shift ou botão do meio seguem abrindo em outra aba */
  const comum = e => e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
  function clicouFita(e){
    const a = e.target.closest('a[data-slug]');
    if(!a || !comum(e)) return;
    e.preventDefault();
    if(!ocupado) ir(a.dataset.slug, a);
  }
  estante.addEventListener('click', clicouFita);
  cap.addEventListener('click', e=>{
    clicouFita(e);
    const b = e.target.matches('.cap-filme') ? cap.querySelector('.cap-play') : e.target.closest('[data-acao]');
    if(!b) return;
    const acao = b.dataset.acao;
    if(acao === 'voltar') voltar();
    if(acao === 'play'){ const v = filme(); pausadoPelaPessoa = !v.paused; v.paused ? v.play().catch(()=>{}) : v.pause(); }
    if(acao === 'mov'){ e.stopPropagation(); document.getElementById('a11yBtn').click(); }
    if(acao === 'lang') document.getElementById('langBtn').click();
    if(acao === 'brief' && comum(e)){
      e.preventDefault();
      history.pushState(null, '', location.pathname); rota(null, true);
      const alvo = document.getElementById('contato');
      alvo.setAttribute('tabindex','-1'); alvo.focus({preventScroll:true});
      alvo.scrollIntoView({behavior:'instant'});
    }
  });
  /* um vídeo vertical por vez */
  cap.addEventListener('play', e=>{ if(!e.target.matches('.cap-filme')) cap.querySelectorAll('.curtos video').forEach(v=>{ if(v!==e.target) v.pause(); }); }, true);
  addEventListener('keydown', e=>{
    if(e.key !== 'Escape' || !aberto) return;
    if(aviso && !aviso.hidden){ document.getElementById('a11yClose').click(); cap.querySelector('[data-acao="mov"]').focus(); return; }
    voltar();
  });
  document.addEventListener('visibilitychange', ()=>{ if(aberto && (document.hidden || motionOK())) acertarFilme(); });
  document.addEventListener('cm-motion', e=>{
    if(!e.detail){
      const slug = destino;              /* desligou com a fita no ar: abre sem o voo */
      assentar(); encerrarIntro(); acender(); alvo = [0,0]; agora = [0,0]; estante.querySelectorAll('.prateleira').forEach(p=> p.style.transform = '');
      if(slug) return empurrar(slug);
    }
    if(aberto) acertarFilme();
  });

  function refazer(){
    assentar(); acender(); montar(); armarIntro();
    if(!aberto) return;
    const antigo = filme(), topo = cap.scrollTop, ativo = document.activeElement, foco = cap.contains(ativo) && (ativo.id ? '#'+ativo.id : ativo.dataset.acao && `[data-acao="${ativo.dataset.acao}"]`);
    pintar(aberto);
    if(antigo){ filme().replaceWith(antigo); olho.observe(antigo); botaoPlay(); if(motionOK()) acertarFilme(); }
    cap.scrollTop = topo;
    document.title = `${aberto.nome} · ${tr('fitas.title')} | eliseu.`;
    if(foco) cap.querySelector(foco).focus({preventScroll:true});
  }
  document.addEventListener('cm-lang', refazer);
  if(document.fonts) document.fonts.load('100px Anton').then(refazer).catch(()=>{});
  montar();
  rota();
  if(!aberto) armarIntro();
  carregando = false;
  /* link direto: o título só pousa quando a tela de abertura sai da frente */
  const boot = document.getElementById('boot');
  if(aberto && boot && !boot.classList.contains('hide')) new MutationObserver((m,o)=>{
    if(!boot.classList.contains('hide')) return;
    o.disconnect();
    if(aberto && motionOK() && !ocupado){ ocupado = true; revelar(); pousar(); depois(420, fim); }
  }).observe(boot, {attributes:true, attributeFilter:['class']});
})();
