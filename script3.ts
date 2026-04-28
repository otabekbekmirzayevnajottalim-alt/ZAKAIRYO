import fs from 'fs';

const rawText = `
Ko‘ngil
Ko‘zgu
Sokin tunlar
Yangi hayot
Qalb nidosi
Yashirin dunyo
Sukunat ovozi
Yolg‘iz shahar
Ko‘hna yurak
Umid yo‘li
Taqdir shamoli
Soya ortida
Qorong‘u kecha
Yangi tong
Yurak izlari
Hayot yo‘llari
Mehr izlari
Sokin vodiy
Qishloq sirlari
Oqibat
Iztirob
Umid
Ko‘ngil sirlari
Yangi dunyo
Sokin shahar
Bozor
Tungi suhbatlar
Sabo va Samandar
Tanho qayiq
Qushlar qaytadi
`;

const lines1 = rawText.split('\n').filter(l => l.trim().length > 0 && !l.startsWith('📖'));

const erkinAbdulla = `
O‘zbegim
Vatan
Sog‘inch
Yurak sadosi
Qalbim
Bahor nafasi
Iztirob
Ko‘ngil gulshani
Sog‘inch qo‘shig‘i
Bahor ertaklari
Ona tilim
Dunyo
Ishq
Ko‘ngil
Yurak nidosi
`.split('\n').filter(l => l.trim().length > 0);

const muhammadYusuf = `
Ona
Vatanim
Ko‘nglim
Ishq
Yurtim
Bahor
Ko‘z yoshlar
Yurak sirlari
Hayot qo‘shiqlari
Sog‘inch
`.split('\n').filter(l => l.trim().length > 0);

const togayMurod = `
Cho‘l yo‘llari
Dasht hikoyalari
Qishloq kechalari
Yashirin hayot
Yurak zarbasi
`.split('\n').filter(l => l.trim().length > 0);

const shukurX = `
Bahor qaytadi
Qishloq odamlari
Sokin daryo
Ko‘hna qishloq
Yashil vodiy
`.split('\n').filter(l => l.trim().length > 0);

const oybek = `
Qalb ovozi
Yangi tong
Ko‘hna tarix
Hayot qo‘shig‘i
Qalb iztirobi
`.split('\n').filter(l => l.trim().length > 0);

const odilY = `
Ko‘hna yo‘llar
Avlodlar dovoni
Tarix va taqdir
Yangi tonglar
O‘tgan kunlar saboqlari
`.split('\n').filter(l => l.trim().length > 0);

const umumiy = `
Yashirin izlar
Qorong‘u qalb
Sokin hayot
Ko‘ngil yo‘li
Hayot sinovlari
Umr hikoyasi
Mehr yo‘li
Sokin kecha
Yolg‘iz yo‘l
Qalb ovozi
`.split('\n').filter(l => l.trim().length > 0);

let idCounter = 236; // Next ID after previous additions
let items = [];

function addItems(list, author, category) {
  list.forEach(title => {
    items.push(`  {
    id: "${idCounter}",
    title: "${title.replace(/"/g, '\\"')}",
    author: "${author}",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "${category}"
  }`);
    idCounter++;
  });
}

addItems(lines1, "O'zbek adabiyoti", "O'zbek nasri");
addItems(erkinAbdulla, "Erkin Vohidov / Abdulla Oripov", "She'riyat");
addItems(muhammadYusuf, "Muhammad Yusuf", "She'riyat");
addItems(togayMurod, "Tog'ay Murod", "O'zbek nasri");
addItems(shukurX, "Shukur Xolmirzayev", "O'zbek nasri");
addItems(oybek, "Oybek", "O'zbek nasri");
addItems(odilY, "Odil Yoqubov", "O'zbek nasri");
addItems(umumiy, "O'zbek adabiyoti", "O'zbek nasri");

const newItemsStr = items.join(',\n');

let appTsx = fs.readFileSync('src/App.tsx', 'utf8');

// remove coverImage property from all objects
appTsx = appTsx.replace(/\s*coverImage:\s*".*?",/g, '');

// Append new items
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);

fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books. Next ID: " + idCounter);
