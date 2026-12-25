/* =========================================================
   FITAS DO ARQUIVO: prateleira de clientes.
   Os dados ficam em clientes.js. Aqui não há nome de cliente nenhum.
========================================================= */
Object.assign(translations.pt, {
  'fitas.eyebrow':'REF: EL-C00 · CLIENTES', 'fitas.title':'Fitas do arquivo',
  'fitas.sub':'Cada fita guarda o trabalho feito para um cliente. Escolha uma e coloque no videocassete.',
  'fitas.pendente':'PENDENTE', 'fitas.virgem':'sua fita aqui', 'fitas.vazio':'INSIRA UMA FITA',
  'fitas.convite':'PROTOCOLAR BRIEFING', 'fitas.board':'PRATELEIRA', 'nle.fitas':'FITAS'
});
Object.assign(translations.en, {
  'fitas.eyebrow':'REF: EL-C00 · CLIENTS', 'fitas.title':'Tapes from the archive',
  'fitas.sub':'Each tape holds the work made for one client. Pick one and put it in the VCR.',
  'fitas.pendente':'PENDING', 'fitas.virgem':'your tape here', 'fitas.vazio':'INSERT A TAPE',
  'fitas.convite':'FILE A BRIEFING', 'fitas.board':'SHELF', 'nle.fitas':'TAPES'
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
  /* texto preto ou creme sobre a cor do cliente, o que tiver mais contraste */
  function tinta(hex){
    const [r,g,b] = [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=> v<=.03928 ? v/12.92 : ((v+.055)/1.055)**2.4);
    const L = .2126*r + .7152*g + .0722*b;
    return (L+.05)/.0575 > .98/(L+.05) ? '#17130F' : '#FBF6EA';
  }
  const texto = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function lombada({slug, href, rotulo, codigo, nome, nota, accent, etiqueta, pendente, virgem, l1, l2}){
    const estilo = `--dw:${Math.round(semente(slug,1)*8)}px;--r:${(semente(slug,2)*2).toFixed(2)}deg;--acento:${accent};--tinta:${tinta(accent)}`;
    return `<li class="fita${virgem?' fita-virgem':''}" style="${estilo}">
      <a href="${href}" aria-label="${texto(rotulo)}" data-l1="${texto(l1)}" data-l2="${texto(l2)}">
        <span class="fita-3d" aria-hidden="true">
          <span class="f-lado f-esq"></span><span class="f-lado f-dir"></span><span class="f-topo"></span>
          <span class="f-frente"><span class="selo">
            <span class="selo-cod">${texto(codigo)}</span>
            ${etiqueta ? `<img class="selo-img" src="${etiqueta}" alt="">` : `<span class="selo-nome">${texto(nome)}</span>`}
            ${nota ? `<span class="selo-nota">${texto(nota)}</span>` : ''}
            ${pendente ? `<span class="selo-pend">${tr('fitas.pendente')}</span>` : ''}
          </span></span>
        </span>
      </a></li>`;
  }

  function montar(){
    const fitas = CLIENTES.map(c=>{
      const tipo = c.tipo[currentLang] || c.tipo.pt;
      return lombada({slug:c.slug, href:`?fita=${encodeURIComponent(c.slug)}`,
        rotulo:[c.nome, tipo, c.ano, c.pendente && tr('fitas.pendente').toLowerCase()].filter(Boolean).join(', '),
        codigo:c.codigo, nome:c.nome, nota:tipo, accent:c.accent, etiqueta:c.etiqueta, pendente:c.pendente,
        l1:c.nome, l2:[tipo, c.ano].filter(Boolean).join(' · ')});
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

  montar();
  document.addEventListener('cm-lang', montar);
})();
