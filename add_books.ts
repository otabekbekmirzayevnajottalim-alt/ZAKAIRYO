import fs from 'fs';

let items = [
  {
    id: "443",
    title: "Yaxshilik",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "444",
    title: "Muzqaymoq",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "445",
    title: "Urushning so‘nggi qurboni",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  }
];

const newItemsStr = items.map(b => `  {
    id: "${b.id}",
    title: "${b.title}",
    author: "${b.author}",
    pdfUrl: "${b.pdfUrl}",
    category: "${b.category}"
  }`).join(',\n');

let appTsx = fs.readFileSync('src/App.tsx', 'utf8');

// Append new items
appTsx = appTsx.replace(/(\s*\})(\n\];)/, `$1,\n${newItemsStr}$2`);

fs.writeFileSync('src/App.tsx', appTsx);
console.log("Added 3 books.");
