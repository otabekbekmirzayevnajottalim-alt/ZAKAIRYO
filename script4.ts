import fs from 'fs';

const abdullaGafur = `
Sarob
Sinchalak
Yodgor
Mening o‘g‘rigina bolam
Shum bola sarguzashtlari
O‘g‘ri
Ko‘r ko‘rona
Anor
Bemor
Mayiz yemagan xotin
`.split('\n').filter(Boolean);

const ozbekHikoyalar = `
Tanlangan hikoyalar
Zamon hikoyalari
Yangi avlod hikoyalari
Hayot hikoyalari
Sovet davri hikoyalari
Qishloq hikoyalari to‘plami
Shahar hikoyalari
Yurak hikoyalari
Sokin hayot hikoyalari
Yoshlar hikoyalari
`.split('\n').filter(Boolean);

const erkinAbdulla2 = `
Saylanma asarlar
She’rlar dunyosi
Vatan madhi
Ko‘ngil kitobi
She’riy dunyo
Yurak va vaqt
Hayot she’rlari
Ona Vatan
Sog‘inch va sevgi
Ruhiy she’rlar
`.split('\n').filter(Boolean);

const muhammadYusuf2 = `
Saylanma she’rlar
Vatanim onam
Ona tilim
Ko‘ngil dardi
Yurtim she’rlari
Sog‘inch ohanglari
Hayot qo‘shig‘i
Yurak nidosi
Bahor she’rlari
Sevgi va vatan
`.split('\n').filter(Boolean);

const togayShukur = `
Qishloq hayoti
Yashil vodiy hikoyalari
Dasht hikoyalari
Cho‘l hayoti
Sokin qishloq
Yurak hikoyalari
Qishloq odamlari
Oq yo‘l
Sokin hayot
Yurak va yer
`.split('\n').filter(Boolean);

const odilOybek = `
Ko‘hna tarix
Hayot yo‘li
Tarix va taqdir
Avlodlar hikoyasi
Qalb ovozi
Yangi zamon
Yorug‘ yo‘l
Tarix saboqlari
Ko‘ngil yo‘li
O‘tgan zamon
`.split('\n').filter(Boolean);

const zamonaviy = `
Yangi hayot sahifalari
Ko‘ngil manzili
Sokin shahar kechalari
Yashirin taqdirlar
Qalb iztirobi
Hayot chorrahasi
Yolg‘iz insonlar
Ko‘hna yurak sirlari
Sukunat ichida
Yangi avlod
Qalb yo‘li
Taqdir izlari
Ko‘ngil sadosi
Yashirin hayotlar
Sokin tong
Yurak va hayot
Soya ortidagi dunyo
Yangi dunyo odamlari
Ko‘ngil yo‘llari
Tinchlik va iztirob
`.split('\n').filter(Boolean);


const fantastika = `
Sirli orol
Yo‘qolgan shahar
Vaqt sayohatchisi
Sirli portal
Yashirin dunyo
Ko‘rinmas kuch
Qorong‘u galaktika
Kosmik sayohat
Sirli laboratoriya
Yangi sayyora
`.split('\n').filter(Boolean);

const detektiv = `
So‘nggi iz
Qotil izidan
Sirli jinoyat
Yo‘qolgan guvoh
Tungi qochqin
Qora izlar
Adolat izlari
So‘nggi dalil
Terror izida
Yashirin jinoyat
`.split('\n').filter(Boolean);

const sevgi = `
Yurak sevgisi
Ayriliq kechasi
Ko‘ngil olovi
Sog‘inch azobi
Yuraksiz sevgi
Ishq sinovi
Ko‘z yoshlari
Senga oshiqman
Yurak iztirobi
Sokin muhabbat
`.split('\n').filter(Boolean);

const umumiy = `
O‘zbek hikoyalar antologiyasi
Zamon hikoyalari 2
Yangi avlod nasri
Qishloq va shahar hikoyalari
O‘zbek romanlari to‘plami
Yosh yozuvchilar asarlari
Zamonaviy qissalar
Hayot hikoyalari 2
Sokin hayot hikoyalari 2
O‘zbek adabiyoti xazinasi
`.split('\n').filter(Boolean);

let idCounter = 321; // previous count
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

addItems(abdullaGafur, "Abdulla Qahhor / G'afur G'ulom", "O'zbek nasri");
addItems(ozbekHikoyalar, "O'zbek adabiyoti", "O'zbek nasri");
addItems(erkinAbdulla2, "Erkin Vohidov / Abdulla Oripov", "She'riyat");
addItems(muhammadYusuf2, "Muhammad Yusuf", "She'riyat");
addItems(togayShukur, "Tog'ay Murod / Shukur Xolmirzayev", "O'zbek nasri");
addItems(odilOybek, "Odil Yoqubov / Oybek", "O'zbek nasri");
addItems(zamonaviy, "O'zbek adabiyoti", "O'zbek nasri");
addItems(fantastika, "O'zbek adabiyoti", "Sarguzashtlar, Fantastika");
addItems(detektiv, "O'zbek adabiyoti", "Detektivlar");
addItems(sevgi, "O'zbek adabiyoti", "O'zbek nasri");
addItems(umumiy, "O'zbek adabiyoti", "O'zbek nasri");

const newItemsStr = items.join(',\n');
let appTsx = fs.readFileSync('src/App.tsx', 'utf8');

// Append new items
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);

fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books. Next ID: " + idCounter);
