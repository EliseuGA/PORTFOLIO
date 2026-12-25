/* =========================================================
   FITAS DO ARQUIVO: só dados.
   A ordem desta lista é a ordem na prateleira e a do "próxima fita".

   Cliente novo = uma pasta em assets/clientes/<slug>/ + um objeto aqui.
   Campo vazio não gera bloco vazio. Enquanto pendente:true, a fita mostra
   a etiqueta PENDENTE.

   accent dos três abaixo: provisório, tirado do avatar de cada um.
========================================================= */
const CLIENTES = [
  {
    slug:'amin-wake', nome:'Amin Wake', codigo:'EL-C01', accent:'#8F97E8', etiqueta:null,
    tipo:{pt:'documentário completo', en:'full documentary'}, ano:2026,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'', poster:'', proporcao:'16/9', bruto:null}, pecas:[],
    layout:'mosaico', autoral:false, link:null, pendente:true
  },
  {
    slug:'von-gusto', nome:'Von Gusto', codigo:'EL-C02', accent:'#E4101F', etiqueta:null,
    tipo:{pt:'vídeos do canal', en:'channel videos'}, ano:2025,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'', poster:'', proporcao:'16/9', bruto:null}, pecas:[],
    layout:'shorts', autoral:false, link:null, pendente:true
  },
  {
    slug:'caioxapo', nome:'caioxapo', codigo:'EL-C03', accent:'#B3A07F', etiqueta:null,
    tipo:{pt:'edição + sprites', en:'editing + sprites'}, ano:2025,
    frase:{pt:'', en:''},
    ficha:{precisava:{pt:'',en:''}, decidi:{pt:'',en:''}, mudou:{pt:'',en:''}},
    papel:[], filme:{src:'', poster:'', proporcao:'16/9', bruto:null}, pecas:[],
    layout:'mosaico', autoral:false, link:null, pendente:true
  }
];
