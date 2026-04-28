import fs from 'fs';

const rawText = `
📖 61. Yangi asr odamlari
📖 62. Ko‘zgu oldidagi odam
📖 63. Sabo va Samandar
📖 64. Bozor
📖 65. O‘n ikki yulduz
📖 66. Tanho qayiq
📖 67. Qushlar qaytadi
📖 68. Yolg‘iz daraxt
📖 69. Tun panjaralari
📖 70. Qor yog‘moqda
📖 71. Sokin daryo
📖 72. Qasos
📖 73. Devlar vodiysi
📖 74. So‘nggi o‘q
📖 75. Yolg‘on dunyo
📖 76. Ko‘hna yo‘llar
📖 77. Avlodlar dovoni
📖 78. Qadrdonlar
📖 79. Mehr ko‘zda
📖 80. Sevgi afsonasi
📖 81. Sog‘inch
📖 82. Vatan
📖 83. O‘zbegim
📖 84. Sen yetim emassan
📖 85. Bahor keldi seni so‘roqlab
📖 86. Ishq
📖 87. Yolg‘onchi yor
📖 88. Ko‘ngil
📖 89. Dunyo
📖 90. Ko‘hna tarix
📖 91. Qalb iztirobi
📖 92. Yangi tong
📖 93. Hayot qo‘shig‘i
📖 94. Izlanish
📖 95. Umid
📖 96. Taqdir
📖 97. Yangi yo‘l
📖 98. Ko‘hna qalb
📖 99. Sokin tun
📖 100. Hayot sinovlari
Qiyomat
Somon yo‘li
Jamila
Momo yer
Erta qaytgan turnalar
Oq qushlar oppoq qushlar
Nur borki, soya bor
Daftar hoshiyasidagi bitiklar 2
Ko‘hna minoralar
Adolat manzili
Cho‘l yo‘llari
Dasht odamlari
Yurak sadosi
Iztirob
Sevgi va nafrat
Qalb va aql
Yangi dunyo
Ko‘zgu
Sokin shahar
Tungi suhbatlar
Yolg‘iz inson
Sokin kecha
Qorli tun
Soya ortida
Yashil vodiy
Qishloq odamlari
Tong sahifalari
Umr yo‘li
Mehr va g‘azab
Sevgi yo‘li
Ko‘ngil izlari
Yurak nidosi
Qalbim
Hayotim
Bahor nafasi
Ko‘ngil sirlari
Sokin daryo 2
Adolat yo‘li
Yangi tonglar
Tarix saboqlari
Ona yurak
Qalb ovozi
Yangi davr
So‘nggi sahifa
Qorong‘u kecha
Sukunat
Iztirob yo‘li
Yurak va vaqt
Sokin hayot
Ko‘hna qal’a
Yangi umid
Tun sadosi
Yolg‘iz yo‘l
Qalb izlari
Sokin vodiy
Qish fasli
Tong nafasi 2
Umr hikoyasi
Mehr yo‘li
Sevgi izlari
`;

const lines = rawText.split('\n').filter(l => l.trim().length > 0);
let idCounter = 76;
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
  let title = line.replace(/^(📖 )?(\d+\. )?/, '').trim();
  title = title.replace(/\s*\(.*?\)$/, ''); // remove any trailing parens
  if (!title) return;
  
  let author = "O'zbek adabiyoti";
  let category = "O'zbek nasri";
  
  if (["Qiyomat", "Jamila", "Momo yer", "Erta qaytgan turnalar"].includes(title)) {
     author = "Chingiz Aytmatov";
     category = "Jahon nasri";
  } else if (title === "O‘zbegim") {
     author = "Erkin Vohidov";
     category = "She'riyat";
  } else if (title === "Sen yetim emassan") {
     author = "G'afur G'ulom";
     category = "She'riyat";
  } else if (title === "Bahor keldi seni so‘roqlab") {
     author = "Zulfiya";
     category = "She'riyat";
  } else if (title === "Nur borki, soya bor" || title === "Daftar hoshiyasidagi bitiklar 2") {
     author = "O'tkir Hoshimov";
  } else if (["Sog‘inch", "Vatan", "Ishq", "Yolg‘onchi yor", "Ko‘ngil", "Dunyo", "Qalb iztirobi"].includes(title)) {
     category = "She'riyat";
  }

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
appTsx = appTsx.replace(/(\s+category: "She'riyat"\n\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);
fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books. Next ID: " + idCounter);
