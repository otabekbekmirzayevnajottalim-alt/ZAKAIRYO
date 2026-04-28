import fs from 'fs';

let items = [
  {
    id: "446",
    title: "Uzun kechalar",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "447",
    title: "Rahmat sizga, xonim",
    author: "Lengston Hyuz",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "448",
    title: "Birinchi sinov",
    author: "Hojiakbar Shayxov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "449",
    title: "Olimjonning sarguzashtlari yoxud zamon va makon oralig'ida",
    author: "Otabek Quvvatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "450",
    title: "Bir kunlik yoz",
    author: "Rey Bredberi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "451",
    title: "O'qituvchi odam bo'lgan ekan...",
    author: "Ayzek Azimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "452",
    title: "O'n besh yoshli kapitan",
    author: "Jyul Vern",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  }
];

const newItemsStr = items.map(b => `  {
    id: "${b.id}",
    title: "${b.title.replace(/"/g, '\\"')}",
    author: "${b.author.replace(/"/g, '\\"')}",
    pdfUrl: "${b.pdfUrl}",
    category: "${b.category}"
  }`).join(',\n');

let appTsx = fs.readFileSync('src/App.tsx', 'utf8');

// Append new items
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);

fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added " + items.length + " books.");
