import fs from 'fs';

const list = [
  "Sariq devni minib",
  "Sehrli qalpoqcha",
  "Besh bolali yigitcha",
  "Shum bola",
  "Alpomish",
  "Zumrad va Qimmat",
  "Boy ila xizmatchi",
  "Ur to‘qmoq",
  "Oygul bilan Baxtiyor",
  "Yoriltosh",
  "Tom Soyerning sarguzashtlari",
  "Gek Finnning sarguzashtlari",
  "Robinzon Kruzo",
  "Gulliverning sayohatlari",
  "Kichkina shahzoda",
  "Qor malikasi",
  "Suv parisi",
  "Olovli kiyik",
  "Pinokkioning sarguzashtlari",
  "Oppoqoy va yetti gnom",
  "Qizil qalpoqcha",
  "Bo‘ri va yetti echkicha",
  "Maugli",
  "Jungle kitobi",
  "Pollyanna",
  "Heidi",
  "Sehrli mamlakat",
  "Sehrgar Oz mamlakati",
  "Nilsning g‘aroyib sayohati",
  "Qushlar tili",
  "Dunyoning eng kichik odami",
  "Sehrli uzuk",
  "Sehrli ko‘zgu",
  "Oltin baliq haqida ertak",
  "Qor malikasi",
  "Kichkina suv parisi",
  "Don Kixot",
  "Uch mushketyor",
  "Kapitan Grant bolalari",
  "Yer markaziga sayohat",
  "80 kunda dunyo bo‘ylab",
  "Sirli orol",
  "Treasure Island",
  "Oltin qo‘ng‘iz",
  "Sherlok Holms hikoyalari",
  "Bolalar uchun ertaklar to‘plami",
  "Afandi latifalari",
  "Nasriddin Afandi sarguzashtlari",
  "Bolalar uchun she’rlar",
  "Qaldirg‘och",
  "Oq kema",
  "Jamila",
  "Erta qaytgan turnalar",
  "Bolalik",
  "Ona",
  "Oq tish",
  "Yovvoyi chaqiriq",
  "Qizil va qora",
  "Anna Karenina",
  "Urush va tinchlik",
  "Ikki kapitan",
  "Timur va uning jamoasi",
  "Dengiz ostida 20000 liga",
  "Qaroqchilar",
  "Sehrli daraxt",
  "Sehrli qalam",
  "Kichkina qahramon",
  "Dono bola",
  "Sodiq do‘st",
  "Qiziqarli sarguzashtlar",
  "Qahramonlar haqida ertaklar",
  "Sehrli sandiq",
  "Oltin kalit",
  "Buratino",
  "Qorbo‘ron",
  "Yaxshi bola",
  "Do‘stlik haqida hikoyalar",
  "Sarguzashtlar olami",
  "Sehrli sayohat",
  "Bolalar dunyosi",
  "Qahramon bola",
  "Oltin yurak",
  "Mehribon qiz",
  "Qiziqarli ertaklar",
  "Sarguzashtchi bola",
  "Yangi do‘stlar",
  "Bolalik xotiralari",
  "Ona mehri",
  "Qahramon qiz",
  "Sehrli olam",
  "Qiziqarli hikoyalar",
  "Bolalar uchun romanlar",
  "O‘rmondagi sarguzasht",
  "Kichkina do‘stlar",
  "Sodiq it",
  "Qiziqarli voqealar",
  "Orzular sari",
  "Yaxshi niyat",
  "Kulgili hikoyalar",
  "Bolalar uchun sarguzashtlar"
];

let idCounter = 453;
let items: string[] = [];

list.forEach(title => {
    let author = "Turli mualliflar / O'zbek xalq ijodi";
    let category = "Bolalar adabiyoti";
    if (["Oq kema", "Jamila", "Erta qaytgan turnalar"].includes(title)) {
      author = "Chingiz Aytmatov";
      category = "Jahon nasri";
    } else if (["Anna Karenina", "Urush va tinchlik", "Bolalik"].includes(title)) {
      author = "Lev Tolstoy";
      category = "Jahon nasri";
    } else if (["Qizil va qora"].includes(title)) {
      author = "Stendal";
      category = "Jahon nasri";
    } else if (["Maugli", "Jungle kitobi"].includes(title)) {
        author = "Redyard Kipling";
    } else if (["Don Kixot"].includes(title)) {
        author = "Migel de Servantes";
    }

    items.push(`  {
    id: "${idCounter}",
    title: "${title.replace(/"/g, '\\"')}",
    author: "${author}",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "${category}"
  }`);
    idCounter++;
});

const newItemsStr = items.join(',\n');
let appTsx = fs.readFileSync('src/App.tsx', 'utf8');
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);
fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books. Next ID: " + idCounter);
