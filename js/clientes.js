/* =========================================================
   FITAS DO ARQUIVO: só dados.
   A ordem desta lista é a ordem na prateleira e a do "próxima fita".

   Cliente novo = uma pasta em assets/clientes/<slug>/ + um objeto aqui.
   Campo vazio não gera bloco vazio. Enquanto pendente:true, a fita mostra
   a etiqueta PENDENTE.

   filme: o loop de destaque (mudo). Tocar com autoplay, muted, loop e playsinline.
           flashes:true quando pisca mais de 3 vezes por segundo: abre parado, com aviso.
   pecas: os vídeos do cliente, até 4.
     yt      id do YouTube (link https://youtu.be/ID,
             miniatura https://img.youtube.com/vi/ID/hqdefault.jpg)
     src     arquivo do repositório, quando não há link externo
     loop    true no vídeo de onde saiu o loop
   autoral:true é o canal do próprio Eliseu, não um cliente.

   accent: provisório em todos. Amin, VonGusto e Caioxapo: tirado do avatar.
   Luca, RunnyIA e MaskedKoda: tirado do próprio loop. Canal: laranja da marca.
========================================================= */
const CLIENTES = [
  {
    slug:'luca-morelli', nome:'Luca Morelli', codigo:'EL-C01', accent:'#8FB4E0', etiqueta:null,
    tipo:{pt:'', en:''}, ano:null,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/luca-morelli/loop.mp4', poster:'assets/clientes/luca-morelli/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'I3MrwuUUFzE', titulo:'F2 e F3', loop:true},
      {yt:'2drod4V3hC4', titulo:'Conheci Max Verstappen no GP de São Paulo'},
      {yt:'YPgtCl1oKVA', titulo:'Kimi Antonelli na Itália'},
      {yt:'ne8DNIAwIok', titulo:'Gasly, Sainz e Bortoleto'}
    ],
    layout:'mosaico', autoral:false, link:null, pendente:true
  },
  {
    slug:'runnyia', nome:'RunnyIA', codigo:'EL-C02', accent:'#8C7DF5', etiqueta:null,
    tipo:{pt:'', en:''}, ano:null,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/runnyia/loop.mp4', poster:'assets/clientes/runnyia/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'84d_b9BWIS0', titulo:'É ridículo, mas faz qualquer canal monetizar', loop:true},
      {yt:'nomhRpPynyg', titulo:'Como ganhei 10k/mês copiando vídeos'}
    ],
    layout:'mosaico', autoral:false, link:null, pendente:true
  },
  {
    slug:'amin-wake', nome:'Amin Wake', codigo:'EL-C03', accent:'#8F97E8', etiqueta:null,
    tipo:{pt:'documentário completo', en:'full documentary'}, ano:2026,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/amin-wake/loop.mp4', poster:'assets/clientes/amin-wake/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'oRYek-iYhSs', titulo:'Farlands', loop:true},
      {yt:'Bt28FbjuNAc', titulo:'Internet Chinesa'},
      {yt:'lcnxmuy5ZQM', titulo:'Programa Infantil'},
      {yt:'FoWW134WwYo', titulo:'Cavernas vol. 2'}
    ],
    layout:'mosaico', autoral:false, link:null, pendente:true
  },
  {
    slug:'caioxapo', nome:'Caioxapo', codigo:'EL-C04', accent:'#B3A07F', etiqueta:null,
    tipo:{pt:'edição + sprites', en:'editing + sprites'}, ano:2025,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/caioxapo/loop.mp4', poster:'assets/clientes/caioxapo/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'iGDj6OzDSZc', titulo:'Needy Girl Overdose', loop:true},
      {yt:'1ixhxSVZtIo', titulo:'ENTENDA FNAF "ALIVE": A Melhor VHS de FNAF feita por um BRASILEIRO'},
      {yt:'019QUG1fmro', titulo:'Os MAIORES MISTÉRIOS da INTERNET BRASILEIRA! (ft. @OGABzinYT)'},
      {yt:'nnONog3UGMk', titulo:'ICEBERG DEFINITIVO dos ANALOG HORROR\'s! (ft. @castelli)'}
    ],
    layout:'mosaico', autoral:false, link:null, pendente:true
  },
  {
    slug:'von-gusto', nome:'VonGusto', codigo:'EL-C05', accent:'#E4101F', etiqueta:null,
    tipo:{pt:'vídeos do canal', en:'channel videos'}, ano:2025,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/von-gusto/loop.mp4', poster:'assets/clientes/von-gusto/poster.webp', proporcao:'16/9', bruto:null, flashes:true},
    pecas:[
      {src:'videos/editVonGusto.mp4', titulo:'editVonGusto', loop:true},
      {src:'videos/gustoCS2_1080x1920p_8mb.mp4', titulo:'gustoCS2'},
      {src:'videos/rageLol_1080x1920_8mb.mp4', titulo:'rageLol'},
      {src:'videos/gritoGusto_1080x1920p_8mb.mp4', titulo:'gritoGusto'}
    ],
    layout:'shorts', autoral:false, link:null, pendente:true
  },
  {
    slug:'cadeirante-maromba', nome:'Cadeirante Maromba', codigo:'EL-C06', accent:'#FF5800', etiqueta:null,
    tipo:{pt:'', en:''}, ano:null,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/cadeirante-maromba/loop.mp4', poster:'assets/clientes/cadeirante-maromba/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'jed83po7YzY', titulo:'RV There Yet?', loop:true},
      {yt:'HAG4VlghNrE', titulo:'R.E.P.O. COM MODS É O PURO SUCO DO CAOS!'},
      {yt:'2TCUJv1k6Fc', titulo:'FNaF Doom\'s'}
    ],
    layout:'mosaico', autoral:true, link:null, pendente:true
  },
  {
    slug:'maskedkoda', nome:'MaskedKoda', codigo:'EL-C07', accent:'#3DBB72', etiqueta:null,
    tipo:{pt:'', en:''}, ano:null,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'assets/clientes/maskedkoda/loop.mp4', poster:'assets/clientes/maskedkoda/poster.webp', proporcao:'16/9', bruto:null},
    pecas:[
      {yt:'OKCy9PfwLWk', titulo:'Testei 10 produtos da Temu', loop:true},
      {yt:'EU7pUOfRlJw', titulo:'Visitei lugares do GTA 6 na vida real'}
    ],
    layout:'mosaico', autoral:false, link:null, pendente:true
  }
];
