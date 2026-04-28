import fs from 'fs';

const rawText = `
Qalb nidosi
Yurakdagi olov
Sog‘inch qo‘shig‘i
Ko‘ngil gulshani
Bahor ertaklari
Ko‘z yoshlar
Yurak sirlari
Hayot qo‘shiqlari
Sokin shabada
Yangi yo‘llar
Ko‘hna yurak
Bozor odamlari
Sukunat ovozi
Taqdir shamoli
Yashirin dunyo
Soya ortidagi hayot
Yolg‘iz shahar
Sokin tunlar
Qishloq hayoti
Umid yo‘li
Hayot darslari
Mehr izlari
Yurak ovozi
Ko‘ngil yo‘li
Yorug‘ dunyo
Tarix nidosi
O‘tgan kunlar davomlari
Sokin vodiy
Qishloq hikoyalari
Yurak zarbasi
Yangi hayot
Sokin kechalar
Qalb og‘riqlari
Ona duosi
Adolat izlab
Qorong‘u yo‘l
Jinoyat izlari
Sirli shahar
Oq tong
Yurak ovozi
Qalb sayohati
Yangi zamon
Sukunat ichida
Yashirin hayot
Ko‘hna dunyo izlari
Tarix va taqdir
Yurakdagi tarix
Qishloq sirlari
Hayot yo‘llari
Sokinlik
Yangi tong
Yolg‘iz kecha
Qalb nuri
Ko‘ngil ovozi
Sokin yurak
Qorong‘u qalb
Yashirin izlar
Soya hayoti
Yurak yo‘li
Hayot va inson
`;

const lines = rawText.split('\n').filter(l => l.trim().length > 0 && !l.startsWith('📖'));
let idCounter = 176;
const covers = [
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1498100152307-ce63fd6c5424?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1505664184731-bc6e5e0d7c04?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1519638831568-d9897f54ed69?auto=format&fit=crop&q=80&w=600"
];

let items = [];

lines.forEach((line) => {
  let title = line.trim();
  if (!title) return;
  
  let author = "O'zbek adabiyoti";
  let category = "O'zbek nasri";

  const cover = covers[idCounter % covers.length];

  items.push(`  {
    id: "${idCounter}",
    title: "${title.replace(/"/g, '\\"')}",
    author: "${author}",
    coverImage: "${cover}",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "${category}"
  }`);
  
  idCounter++;
});

const newItemsStr = items.join(',\n');

let appTsx = fs.readFileSync('src/App.tsx', 'utf8');

// Replace the end of the array
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);
fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books. Next ID: " + idCounter);
