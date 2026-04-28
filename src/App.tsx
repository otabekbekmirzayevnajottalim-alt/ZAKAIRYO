import React, { useState, useEffect, useMemo } from 'react';
import { BookMarked, Bookmark, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Book {
  id: string;
  title: string;
  author: string;
  pdfUrl: string;
  category: string;
}

const CATEGORIES = [
  "Barcha kitoblar",
  "O'zbek nasri",
  "Jahon nasri",
  "She'riyat",
  "Tarixiy asarlar",
  "Bolalar adabiyoti",
  "Detektivlar",
  "Sarguzashtlar, Fantastika"
];

const BOOKS: Book[] = [
  {
    id: "1",
    title: "O'tkan kunlar",
    author: "Abdulla Qodiriy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "2",
    title: "Ikki eshik orasi",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "3",
    title: "Mehrobdan chayon",
    author: "Abdulla Qodiriy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "4",
    title: "Yulduzli tunlar",
    author: "Pirimqul Qodirov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "5",
    title: "Shaytanat",
    author: "Tohir Malik",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "6",
    title: "Alkimyogar",
    author: "Paulo Koelo",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "7",
    title: "Kichkina shahzoda",
    author: "Antuan de Sent-Ekzyuperi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "8",
    title: "Dunyoning ishlari",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "9",
    title: "Martin Iden",
    author: "Jek London",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "10",
    title: "Usta va Margarita",
    author: "Mixail Bulgakov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "11",
    title: "Kecha va kunduz",
    author: "Abdulhamid Cho'lpon",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "12",
    title: "Sariq devni minib",
    author: "Xudoyberdi To'xtaboyev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "13",
    title: "Jaloliddin Manguberdi",
    author: "Erkin Samandar",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "14",
    title: "Alisher Navoiy gʻazallari",
    author: "Alisher Navoiy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "15",
    title: "Qadr kechasidagi qotillik",
    author: "Sindarov Komil",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "16",
    title: "O'g'irlangan bolalik",
    author: "Sindarov Komil",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "17",
    title: "So'poqsoydagi sirli qotillik",
    author: "Sindarov Komil",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "18",
    title: "Marhumlar oroli. Birinchi kitob",
    author: "Sultonov Davron Mo'min",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "19",
    title: "Afsonaviy ko'zgu siri",
    author: "Sultonov Davron Mo'min",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "20",
    title: "Venesiya missiyasi",
    author: "Jeyms Xedli Cheyz",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "21",
    title: "Ikki ayolga bir mahbub",
    author: "Frederik Dar",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "22",
    title: "Marhumlar oroli. Ikkinchi kitob",
    author: "Sultonov Davron Mo'min",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "23",
    title: "Rebekka",
    author: "Dafna dyu More",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "24",
    title: "Yot qiyofa (Chujoe lico)",
    author: "Enn Perri",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "25",
    title: "Vaqt mashinasi. Hikoyalar",
    author: "Uells Gerbert",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "26",
    title: "Oyga sayohat",
    author: "Edgar Allan Po",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "27",
    title: "Guliston",
    author: "Sa'diy Sheroziy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "28",
    title: "Oltin zanglamas",
    author: "Shuhrat",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "29",
    title: "Ikki karra ikki besh",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "30",
    title: "Ulug'bek xazinasi",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "31",
    title: "Xalq bo'l, Elim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "32",
    title: "Boburnoma",
    author: "Zahriddin Muhammad Bobur",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "33",
    title: "Urush va tinchlik",
    author: "Lev Tolstoy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "34",
    title: "Romeo va Julyetta",
    author: "Uilyam Shekspir",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "35",
    title: "Garri Potter va hikmatlar toshi",
    author: "J.K. Rouling",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "36",
    title: "Shum bola",
    author: "G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "37",
    title: "Alpomish",
    author: "Xalq dostoni",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "38",
    title: "O'tkan kunlar hikoyalari",
    author: "Abdulla Qodiriy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "39",
    title: "Sarob",
    author: "Abdulla Qahhor",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "40",
    title: "Ko'hna dunyo",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "41",
    title: "Otamdan qolgan dalalar",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "42",
    title: "Bahor qaytmaydi",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "43",
    title: "Qutlug' qon",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "44",
    title: "Navoiy",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "45",
    title: "Bolalik",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "46",
    title: "Ufq",
    author: "Said Ahmad",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "47",
    title: "Jimjitlik",
    author: "Said Ahmad",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "48",
    title: "Oq kema",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "49",
    title: "Asrga tatigulik kun",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "50",
    title: "Temur tuzuklari",
    author: "Amir Temur",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Tarixiy asarlar"
  },
  {
    id: "51",
    title: "Rustamxon",
    author: "Xalq dostoni",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "52",
    title: "Kuntug'mish",
    author: "Xalq dostoni",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "53",
    title: "Chinor",
    author: "Asqad Muxtor",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "54",
    title: "Odamlar nima derkin",
    author: "O'zbek xalq asari",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "55",
    title: "Tushda kechgan umrlar",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "56",
    title: "Yuraklar jangi",
    author: "G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "57",
    title: "Olabo'ji",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "58",
    title: "Qora kitob",
    author: "Orxan Pamuk",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "59",
    title: "Mangu dunyo",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "60",
    title: "Saylanma",
    author: "Erkin Vohidov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "61",
    title: "Hazon bo'lgan bahor",
    author: "Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "62",
    title: "Tong nafasi",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "63",
    title: "Kelinlar qo'zg'oloni",
    author: "Said Ahmad",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "64",
    title: "Qiyomat qarz",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "65",
    title: "Daftar hoshiyasidagi bitiklar",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "66",
    title: "Oq otli",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "67",
    title: "Yolg'izlik",
    author: "Tohir Malik",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "68",
    title: "Ot kishnagan oqshom",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "69",
    title: "Bahor qaytadi",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "70",
    title: "Ko'hna qishloq",
    author: "Said Ahmad",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "71",
    title: "Yashil nido",
    author: "O'zbek nasri",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "72",
    title: "Oqibat",
    author: "O'zbek nasri",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "73",
    title: "Qadrim",
    author: "Zulfiya",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "74",
    title: "Haj daftari",
    author: "Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "75",
    title: "Ona tilim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "76",
    title: "Yangi asr odamlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "77",
    title: "Ko‘zgu oldidagi odam",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "78",
    title: "Sabo va Samandar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "79",
    title: "Bozor",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "80",
    title: "O‘n ikki yulduz",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "81",
    title: "Tanho qayiq",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "82",
    title: "Qushlar qaytadi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "83",
    title: "Yolg‘iz daraxt",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "84",
    title: "Tun panjaralari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "85",
    title: "Qor yog‘moqda",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "86",
    title: "Sokin daryo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "87",
    title: "Qasos",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "88",
    title: "Devlar vodiysi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "89",
    title: "So‘nggi o‘q",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "90",
    title: "Yolg‘on dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "91",
    title: "Ko‘hna yo‘llar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "92",
    title: "Avlodlar dovoni",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "93",
    title: "Qadrdonlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "94",
    title: "Mehr ko‘zda",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "95",
    title: "Sevgi afsonasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "96",
    title: "Sog‘inch",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "97",
    title: "Vatan",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "98",
    title: "O‘zbegim",
    author: "Erkin Vohidov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "99",
    title: "Sen yetim emassan",
    author: "G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "100",
    title: "Bahor keldi seni so‘roqlab",
    author: "Zulfiya",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "101",
    title: "Ishq",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "102",
    title: "Yolg‘onchi yor",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "103",
    title: "Ko‘ngil",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "104",
    title: "Dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "105",
    title: "Ko‘hna tarix",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "106",
    title: "Qalb iztirobi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "107",
    title: "Yangi tong",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "108",
    title: "Hayot qo‘shig‘i",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "109",
    title: "Izlanish",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "110",
    title: "Umid",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "111",
    title: "Taqdir",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "112",
    title: "Yangi yo‘l",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "113",
    title: "Ko‘hna qalb",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "114",
    title: "Sokin tun",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "115",
    title: "Hayot sinovlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "116",
    title: "Qiyomat",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "117",
    title: "Somon yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "118",
    title: "Jamila",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "119",
    title: "Momo yer",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "120",
    title: "Erta qaytgan turnalar",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "121",
    title: "Oq qushlar oppoq qushlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "122",
    title: "Nur borki, soya bor",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "123",
    title: "Daftar hoshiyasidagi bitiklar 2",
    author: "O'tkir Hoshimov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "124",
    title: "Ko‘hna minoralar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "125",
    title: "Adolat manzili",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "126",
    title: "Cho‘l yo‘llari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "127",
    title: "Dasht odamlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "128",
    title: "Yurak sadosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "129",
    title: "Iztirob",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "130",
    title: "Sevgi va nafrat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "131",
    title: "Qalb va aql",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "132",
    title: "Yangi dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "133",
    title: "Ko‘zgu",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "134",
    title: "Sokin shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "135",
    title: "Tungi suhbatlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "136",
    title: "Yolg‘iz inson",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "137",
    title: "Sokin kecha",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "138",
    title: "Qorli tun",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "139",
    title: "Soya ortida",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "140",
    title: "Yashil vodiy",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "141",
    title: "Qishloq odamlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "142",
    title: "Tong sahifalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "143",
    title: "Umr yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "144",
    title: "Mehr va g‘azab",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "145",
    title: "Sevgi yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "146",
    title: "Ko‘ngil izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "147",
    title: "Yurak nidosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "148",
    title: "Qalbim",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "149",
    title: "Hayotim",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "150",
    title: "Bahor nafasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "151",
    title: "Ko‘ngil sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "152",
    title: "Sokin daryo 2",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "153",
    title: "Adolat yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "154",
    title: "Yangi tonglar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "155",
    title: "Tarix saboqlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "156",
    title: "Ona yurak",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "157",
    title: "Qalb ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "158",
    title: "Yangi davr",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "159",
    title: "So‘nggi sahifa",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "160",
    title: "Qorong‘u kecha",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "161",
    title: "Sukunat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "162",
    title: "Iztirob yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "163",
    title: "Yurak va vaqt",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "164",
    title: "Sokin hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "165",
    title: "Ko‘hna qal’a",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "166",
    title: "Yangi umid",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "167",
    title: "Tun sadosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "168",
    title: "Yolg‘iz yo‘l",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "169",
    title: "Qalb izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "170",
    title: "Sokin vodiy",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "171",
    title: "Qish fasli",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "172",
    title: "Tong nafasi 2",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "173",
    title: "Umr hikoyasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "174",
    title: "Mehr yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "175",
    title: "Sevgi izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "176",
    title: "Qalb nidosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "177",
    title: "Yurakdagi olov",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "178",
    title: "Sog‘inch qo‘shig‘i",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "179",
    title: "Ko‘ngil gulshani",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "180",
    title: "Bahor ertaklari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "181",
    title: "Ko‘z yoshlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "182",
    title: "Yurak sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "183",
    title: "Hayot qo‘shiqlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "184",
    title: "Sokin shabada",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "185",
    title: "Yangi yo‘llar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "186",
    title: "Ko‘hna yurak",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "187",
    title: "Bozor odamlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "188",
    title: "Sukunat ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "189",
    title: "Taqdir shamoli",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "190",
    title: "Yashirin dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "191",
    title: "Soya ortidagi hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "192",
    title: "Yolg‘iz shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "193",
    title: "Sokin tunlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "194",
    title: "Qishloq hayoti",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "195",
    title: "Umid yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "196",
    title: "Hayot darslari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "197",
    title: "Mehr izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "198",
    title: "Yurak ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "199",
    title: "Ko‘ngil yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "200",
    title: "Yorug‘ dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "201",
    title: "Tarix nidosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "202",
    title: "O‘tgan kunlar davomlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "203",
    title: "Sokin vodiy",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "204",
    title: "Qishloq hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "205",
    title: "Yurak zarbasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "206",
    title: "Yangi hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "207",
    title: "Sokin kechalar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "208",
    title: "Qalb og‘riqlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "209",
    title: "Ona duosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "210",
    title: "Adolat izlab",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "211",
    title: "Qorong‘u yo‘l",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "212",
    title: "Jinoyat izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "213",
    title: "Sirli shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "214",
    title: "Oq tong",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "215",
    title: "Yurak ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "216",
    title: "Qalb sayohati",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "217",
    title: "Yangi zamon",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "218",
    title: "Sukunat ichida",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "219",
    title: "Yashirin hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "220",
    title: "Ko‘hna dunyo izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "221",
    title: "Tarix va taqdir",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "222",
    title: "Yurakdagi tarix",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "223",
    title: "Qishloq sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "224",
    title: "Hayot yo‘llari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "225",
    title: "Sokinlik",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "226",
    title: "Yangi tong",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "227",
    title: "Yolg‘iz kecha",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "228",
    title: "Qalb nuri",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "229",
    title: "Ko‘ngil ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "230",
    title: "Sokin yurak",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "231",
    title: "Qorong‘u qalb",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "232",
    title: "Yashirin izlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "233",
    title: "Soya hayoti",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "234",
    title: "Yurak yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "235",
    title: "Hayot va inson",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "236",
    title: "Ko‘ngil",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "237",
    title: "Ko‘zgu",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "238",
    title: "Sokin tunlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "239",
    title: "Yangi hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "240",
    title: "Qalb nidosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "241",
    title: "Yashirin dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "242",
    title: "Sukunat ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "243",
    title: "Yolg‘iz shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "244",
    title: "Ko‘hna yurak",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "245",
    title: "Umid yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "246",
    title: "Taqdir shamoli",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "247",
    title: "Soya ortida",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "248",
    title: "Qorong‘u kecha",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "249",
    title: "Yangi tong",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "250",
    title: "Yurak izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "251",
    title: "Hayot yo‘llari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "252",
    title: "Mehr izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "253",
    title: "Sokin vodiy",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "254",
    title: "Qishloq sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "255",
    title: "Oqibat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "256",
    title: "Iztirob",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "257",
    title: "Umid",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "258",
    title: "Ko‘ngil sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "259",
    title: "Yangi dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "260",
    title: "Sokin shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "261",
    title: "Bozor",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "262",
    title: "Tungi suhbatlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "263",
    title: "Sabo va Samandar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "264",
    title: "Tanho qayiq",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "265",
    title: "Qushlar qaytadi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "266",
    title: "O‘zbegim",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "267",
    title: "Vatan",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "268",
    title: "Sog‘inch",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "269",
    title: "Yurak sadosi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "270",
    title: "Qalbim",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "271",
    title: "Bahor nafasi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "272",
    title: "Iztirob",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "273",
    title: "Ko‘ngil gulshani",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "274",
    title: "Sog‘inch qo‘shig‘i",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "275",
    title: "Bahor ertaklari",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "276",
    title: "Ona tilim",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "277",
    title: "Dunyo",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "278",
    title: "Ishq",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "279",
    title: "Ko‘ngil",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "280",
    title: "Yurak nidosi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "281",
    title: "Ona",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "282",
    title: "Vatanim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "283",
    title: "Ko‘nglim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "284",
    title: "Ishq",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "285",
    title: "Yurtim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "286",
    title: "Bahor",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "287",
    title: "Ko‘z yoshlar",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "288",
    title: "Yurak sirlari",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "289",
    title: "Hayot qo‘shiqlari",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "290",
    title: "Sog‘inch",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "291",
    title: "Cho‘l yo‘llari",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "292",
    title: "Dasht hikoyalari",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "293",
    title: "Qishloq kechalari",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "294",
    title: "Yashirin hayot",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "295",
    title: "Yurak zarbasi",
    author: "Tog'ay Murod",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "296",
    title: "Bahor qaytadi",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "297",
    title: "Qishloq odamlari",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "298",
    title: "Sokin daryo",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "299",
    title: "Ko‘hna qishloq",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "300",
    title: "Yashil vodiy",
    author: "Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "301",
    title: "Qalb ovozi",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "302",
    title: "Yangi tong",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "303",
    title: "Ko‘hna tarix",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "304",
    title: "Hayot qo‘shig‘i",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "305",
    title: "Qalb iztirobi",
    author: "Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "306",
    title: "Ko‘hna yo‘llar",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "307",
    title: "Avlodlar dovoni",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "308",
    title: "Tarix va taqdir",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "309",
    title: "Yangi tonglar",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "310",
    title: "O‘tgan kunlar saboqlari",
    author: "Odil Yoqubov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "311",
    title: "Yashirin izlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "312",
    title: "Qorong‘u qalb",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "313",
    title: "Sokin hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "314",
    title: "Ko‘ngil yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "315",
    title: "Hayot sinovlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "316",
    title: "Umr hikoyasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "317",
    title: "Mehr yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "318",
    title: "Sokin kecha",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "319",
    title: "Yolg‘iz yo‘l",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "320",
    title: "Qalb ovozi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "321",
    title: "Sarob",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "322",
    title: "Sinchalak",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "323",
    title: "Yodgor",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "324",
    title: "Mening o‘g‘rigina bolam",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "325",
    title: "Shum bola sarguzashtlari",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "326",
    title: "O‘g‘ri",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "327",
    title: "Ko‘r ko‘rona",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "328",
    title: "Anor",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "329",
    title: "Bemor",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "330",
    title: "Mayiz yemagan xotin",
    author: "Abdulla Qahhor / G'afur G'ulom",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "331",
    title: "Tanlangan hikoyalar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "332",
    title: "Zamon hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "333",
    title: "Yangi avlod hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "334",
    title: "Hayot hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "335",
    title: "Sovet davri hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "336",
    title: "Qishloq hikoyalari to‘plami",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "337",
    title: "Shahar hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "338",
    title: "Yurak hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "339",
    title: "Sokin hayot hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "340",
    title: "Yoshlar hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "341",
    title: "Saylanma asarlar",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "342",
    title: "She’rlar dunyosi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "343",
    title: "Vatan madhi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "344",
    title: "Ko‘ngil kitobi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "345",
    title: "She’riy dunyo",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "346",
    title: "Yurak va vaqt",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "347",
    title: "Hayot she’rlari",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "348",
    title: "Ona Vatan",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "349",
    title: "Sog‘inch va sevgi",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "350",
    title: "Ruhiy she’rlar",
    author: "Erkin Vohidov / Abdulla Oripov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "351",
    title: "Saylanma she’rlar",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "352",
    title: "Vatanim onam",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "353",
    title: "Ona tilim",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "354",
    title: "Ko‘ngil dardi",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "355",
    title: "Yurtim she’rlari",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "356",
    title: "Sog‘inch ohanglari",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "357",
    title: "Hayot qo‘shig‘i",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "358",
    title: "Yurak nidosi",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "359",
    title: "Bahor she’rlari",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "360",
    title: "Sevgi va vatan",
    author: "Muhammad Yusuf",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "She'riyat"
  },
  {
    id: "361",
    title: "Qishloq hayoti",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "362",
    title: "Yashil vodiy hikoyalari",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "363",
    title: "Dasht hikoyalari",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "364",
    title: "Cho‘l hayoti",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "365",
    title: "Sokin qishloq",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "366",
    title: "Yurak hikoyalari",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "367",
    title: "Qishloq odamlari",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "368",
    title: "Oq yo‘l",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "369",
    title: "Sokin hayot",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "370",
    title: "Yurak va yer",
    author: "Tog'ay Murod / Shukur Xolmirzayev",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "371",
    title: "Ko‘hna tarix",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "372",
    title: "Hayot yo‘li",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "373",
    title: "Tarix va taqdir",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "374",
    title: "Avlodlar hikoyasi",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "375",
    title: "Qalb ovozi",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "376",
    title: "Yangi zamon",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "377",
    title: "Yorug‘ yo‘l",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "378",
    title: "Tarix saboqlari",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "379",
    title: "Ko‘ngil yo‘li",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "380",
    title: "O‘tgan zamon",
    author: "Odil Yoqubov / Oybek",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "381",
    title: "Yangi hayot sahifalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "382",
    title: "Ko‘ngil manzili",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "383",
    title: "Sokin shahar kechalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "384",
    title: "Yashirin taqdirlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "385",
    title: "Qalb iztirobi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "386",
    title: "Hayot chorrahasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "387",
    title: "Yolg‘iz insonlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "388",
    title: "Ko‘hna yurak sirlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "389",
    title: "Sukunat ichida",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "390",
    title: "Yangi avlod",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "391",
    title: "Qalb yo‘li",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "392",
    title: "Taqdir izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "393",
    title: "Ko‘ngil sadosi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "394",
    title: "Yashirin hayotlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "395",
    title: "Sokin tong",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "396",
    title: "Yurak va hayot",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "397",
    title: "Soya ortidagi dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "398",
    title: "Yangi dunyo odamlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "399",
    title: "Ko‘ngil yo‘llari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "400",
    title: "Tinchlik va iztirob",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "401",
    title: "Sirli orol",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "402",
    title: "Yo‘qolgan shahar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "403",
    title: "Vaqt sayohatchisi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "404",
    title: "Sirli portal",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "405",
    title: "Yashirin dunyo",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "406",
    title: "Ko‘rinmas kuch",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "407",
    title: "Qorong‘u galaktika",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "408",
    title: "Kosmik sayohat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "409",
    title: "Sirli laboratoriya",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "410",
    title: "Yangi sayyora",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Sarguzashtlar, Fantastika"
  },
  {
    id: "411",
    title: "So‘nggi iz",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "412",
    title: "Qotil izidan",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "413",
    title: "Sirli jinoyat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "414",
    title: "Yo‘qolgan guvoh",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "415",
    title: "Tungi qochqin",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "416",
    title: "Qora izlar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "417",
    title: "Adolat izlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "418",
    title: "So‘nggi dalil",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "419",
    title: "Terror izida",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "420",
    title: "Yashirin jinoyat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Detektivlar"
  },
  {
    id: "421",
    title: "Yurak sevgisi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "422",
    title: "Ayriliq kechasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "423",
    title: "Ko‘ngil olovi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "424",
    title: "Sog‘inch azobi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "425",
    title: "Yuraksiz sevgi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "426",
    title: "Ishq sinovi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "427",
    title: "Ko‘z yoshlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "428",
    title: "Senga oshiqman",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "429",
    title: "Yurak iztirobi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "430",
    title: "Sokin muhabbat",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "431",
    title: "O‘zbek hikoyalar antologiyasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "432",
    title: "Zamon hikoyalari 2",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "433",
    title: "Yangi avlod nasri",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "434",
    title: "Qishloq va shahar hikoyalari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "435",
    title: "O‘zbek romanlari to‘plami",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "436",
    title: "Yosh yozuvchilar asarlari",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "437",
    title: "Zamonaviy qissalar",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "438",
    title: "Hayot hikoyalari 2",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "439",
    title: "Sokin hayot hikoyalari 2",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "440",
    title: "O‘zbek adabiyoti xazinasi",
    author: "O'zbek adabiyoti",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "441",
    title: "Uloqda",
    author: "Abdulla Qahhor",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
  {
    id: "442",
    title: "Adabiyot muallimi",
    author: "Abdulla Qahhor",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "O'zbek nasri"
  },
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
  },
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
  },
  {
    id: "453",
    title: "Sariq devni minib",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "454",
    title: "Sehrli qalpoqcha",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "455",
    title: "Besh bolali yigitcha",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "456",
    title: "Shum bola",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "457",
    title: "Alpomish",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "458",
    title: "Zumrad va Qimmat",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "459",
    title: "Boy ila xizmatchi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "460",
    title: "Ur to‘qmoq",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "461",
    title: "Oygul bilan Baxtiyor",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "462",
    title: "Yoriltosh",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "463",
    title: "Tom Soyerning sarguzashtlari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "464",
    title: "Gek Finnning sarguzashtlari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "465",
    title: "Robinzon Kruzo",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "466",
    title: "Gulliverning sayohatlari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "467",
    title: "Kichkina shahzoda",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "468",
    title: "Qor malikasi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "469",
    title: "Suv parisi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "470",
    title: "Olovli kiyik",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "471",
    title: "Pinokkioning sarguzashtlari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "472",
    title: "Oppoqoy va yetti gnom",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "473",
    title: "Qizil qalpoqcha",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "474",
    title: "Bo‘ri va yetti echkicha",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "475",
    title: "Maugli",
    author: "Redyard Kipling",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "476",
    title: "Jungle kitobi",
    author: "Redyard Kipling",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "477",
    title: "Pollyanna",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "478",
    title: "Heidi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "479",
    title: "Sehrli mamlakat",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "480",
    title: "Sehrgar Oz mamlakati",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "481",
    title: "Nilsning g‘aroyib sayohati",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "482",
    title: "Qushlar tili",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "483",
    title: "Dunyoning eng kichik odami",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "484",
    title: "Sehrli uzuk",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "485",
    title: "Sehrli ko‘zgu",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "486",
    title: "Oltin baliq haqida ertak",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "487",
    title: "Qor malikasi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "488",
    title: "Kichkina suv parisi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "489",
    title: "Don Kixot",
    author: "Migel de Servantes",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "490",
    title: "Uch mushketyor",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "491",
    title: "Kapitan Grant bolalari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "492",
    title: "Yer markaziga sayohat",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "493",
    title: "80 kunda dunyo bo‘ylab",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "494",
    title: "Sirli orol",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "495",
    title: "Treasure Island",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "496",
    title: "Oltin qo‘ng‘iz",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "497",
    title: "Sherlok Holms hikoyalari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "498",
    title: "Bolalar uchun ertaklar to‘plami",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "499",
    title: "Afandi latifalari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "500",
    title: "Nasriddin Afandi sarguzashtlari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "501",
    title: "Bolalar uchun she’rlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "502",
    title: "Qaldirg‘och",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "503",
    title: "Oq kema",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "504",
    title: "Jamila",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "505",
    title: "Erta qaytgan turnalar",
    author: "Chingiz Aytmatov",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "506",
    title: "Bolalik",
    author: "Lev Tolstoy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "507",
    title: "Ona",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "508",
    title: "Oq tish",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "509",
    title: "Yovvoyi chaqiriq",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "510",
    title: "Qizil va qora",
    author: "Stendal",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "511",
    title: "Anna Karenina",
    author: "Lev Tolstoy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "512",
    title: "Urush va tinchlik",
    author: "Lev Tolstoy",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Jahon nasri"
  },
  {
    id: "513",
    title: "Ikki kapitan",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "514",
    title: "Timur va uning jamoasi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "515",
    title: "Dengiz ostida 20000 liga",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "516",
    title: "Qaroqchilar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "517",
    title: "Sehrli daraxt",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "518",
    title: "Sehrli qalam",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "519",
    title: "Kichkina qahramon",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "520",
    title: "Dono bola",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "521",
    title: "Sodiq do‘st",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "522",
    title: "Qiziqarli sarguzashtlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "523",
    title: "Qahramonlar haqida ertaklar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "524",
    title: "Sehrli sandiq",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "525",
    title: "Oltin kalit",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "526",
    title: "Buratino",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "527",
    title: "Qorbo‘ron",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "528",
    title: "Yaxshi bola",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "529",
    title: "Do‘stlik haqida hikoyalar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "530",
    title: "Sarguzashtlar olami",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "531",
    title: "Sehrli sayohat",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "532",
    title: "Bolalar dunyosi",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "533",
    title: "Qahramon bola",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "534",
    title: "Oltin yurak",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "535",
    title: "Mehribon qiz",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "536",
    title: "Qiziqarli ertaklar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "537",
    title: "Sarguzashtchi bola",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "538",
    title: "Yangi do‘stlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "539",
    title: "Bolalik xotiralari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "540",
    title: "Ona mehri",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "541",
    title: "Qahramon qiz",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "542",
    title: "Sehrli olam",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "543",
    title: "Qiziqarli hikoyalar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "544",
    title: "Bolalar uchun romanlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "545",
    title: "O‘rmondagi sarguzasht",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "546",
    title: "Kichkina do‘stlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "547",
    title: "Sodiq it",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "548",
    title: "Qiziqarli voqealar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "549",
    title: "Orzular sari",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "550",
    title: "Yaxshi niyat",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "551",
    title: "Kulgili hikoyalar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  },
  {
    id: "552",
    title: "Bolalar uchun sarguzashtlar",
    author: "Turli mualliflar / O'zbek xalq ijodi",
    pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    category: "Bolalar adabiyoti"
  }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [savedBookIds, setSavedBookIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');
  const [activeCategory, setActiveCategory] = useState<string>("Barcha kitoblar");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load saved books carefully handling potential localStorage errors
    try {
      const saved = localStorage.getItem('zakariyo_kutubxona_saved');
      if (saved) {
        setSavedBookIds(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not read from local storage", e);
    }
    setLoading(false);
  }, []);

  const toggleSaveBook = (bookId: string) => {
    setSavedBookIds(prev => {
      const newSaved = prev.includes(bookId)
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId];
      
      try {
        localStorage.setItem('zakariyo_kutubxona_saved', JSON.stringify(newSaved));
      } catch (e) {
        console.warn("Could not write to local storage", e);
      }
      return newSaved;
    });
  };

  const filteredBooks = useMemo(() => {
    let result = BOOKS;
    
    // Filter by saved status
    if (activeTab === 'saved') {
      result = result.filter(book => savedBookIds.includes(book.id));
    }
    
    // Filter by category
    if (activeCategory !== "Barcha kitoblar") {
      result = result.filter(book => book.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim() !== '') {
      const lowercaseQuery = searchQuery.toLowerCase();
      result = result.filter(book => 
        book.title.toLowerCase().includes(lowercaseQuery) || 
        book.author.toLowerCase().includes(lowercaseQuery)
      );
    }
    return result;
  }, [searchQuery, activeTab, savedBookIds, activeCategory]);

  const handleRead = (pdfUrl: string) => {
    // Open in Google PDF Viewer
    const googleViewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(pdfUrl)}`;
    window.open(googleViewerUrl, '_blank');
  };

  const handleDownload = (book: Book) => {
    // Basic download via anchor tag
    const link = document.createElement("a");
    link.href = book.pdfUrl;
    link.target = "_blank";
    link.download = `${book.title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen relative flex flex-col pt-0 m-0">
      <div className="fixed inset-0 grid-pattern pointer-events-none z-0"></div>
      
      {/* Header */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end px-6 md:px-12 py-6 md:py-8 border-b border-black/10 gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-1 opacity-60">Raqamli Kutubxona</span>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-theme-ink">Zakariyo <span className="italic font-normal">Najottalim</span></h1>
        </div>

        <div className="flex gap-6 md:gap-8 text-[12px] uppercase tracking-widest font-semibold items-center">
          <button
            onClick={() => setActiveTab('all')}
            className={`pb-1 transition-all ${
              activeTab === 'all' 
                ? 'border-b border-black text-black' 
                : 'opacity-40 hover:opacity-100 text-black'
            }`}
          >
            Katalog
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`pb-1 transition-all flex items-center gap-1 ${
              activeTab === 'saved' 
                ? 'border-b border-black text-black' 
                : 'opacity-40 hover:opacity-100 text-black'
            }`}
          >
            Mening fondim
            {savedBookIds.length > 0 && activeTab !== 'saved' && (
              <span className="bg-theme-accent text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px]">
                {savedBookIds.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-grow flex flex-col md:flex-row p-6 md:p-12 gap-8 md:gap-12 overflow-hidden items-start max-w-7xl mx-auto w-full">
        <aside className="w-full md:w-48 flex flex-col gap-8 shrink-0">
          <div className="flex flex-col gap-3">
            <h3 className="font-serif italic text-lg border-b border-black/5 pb-2">Janrlar</h3>
            <ul className="flex flex-col gap-2 text-sm text-theme-muted font-light">
              {CATEGORIES.map(category => (
                <li key={category}>
                  <button 
                    onClick={() => setActiveCategory(category)}
                    className={`text-left transition-colors ${activeCategory === category ? 'text-black font-semibold' : 'hover:text-black'}`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 md:mt-auto p-4 bg-theme-accent/10 border border-theme-accent/20 rounded-lg hidden md:block">
            <p className="text-[11px] font-semibold uppercase tracking-tighter mb-2 text-theme-ink">Yuklab olish</p>
            <p className="text-xs leading-relaxed opacity-70">Kitoblarni PDF formatida yuklab olib, o'z qurilmangizda mutolaa qilishingiz mumkin.</p>
          </div>
        </aside>

        <section className="flex-grow flex flex-col gap-10 w-full overflow-y-auto pb-24 pr-2" style={{ maxHeight: '100%' }}>
          <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl md:text-4xl text-theme-ink">
              Badiiy <span className="italic">Durbonlar</span>
              <span className="text-sm font-sans font-medium text-theme-muted ml-3 tracking-normal border border-black/10 px-3 py-1 rounded-full bg-white/50 align-middle inline-block transform -translate-y-1">
                {filteredBooks.length} ta kitob
              </span>
            </h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Kitob izlash..."
                className="bg-white/80 border border-black/10 px-4 py-2 text-sm rounded-full w-full sm:w-64 focus:outline-none focus:border-theme-accent text-theme-ink placeholder:text-theme-muted"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredBooks.map((book) => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  isSaved={savedBookIds.includes(book.id)}
                  onToggleSave={toggleSaveBook}
                  onRead={handleRead}
                  onDownload={handleDownload}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <BookMarked size={32} />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Kitob topilmadi</h3>
            <p className="text-gray-500">
              {activeTab === 'saved' 
                ? "Sizda saqlangan kitoblar yo'q. Barcha kitoblar bo'limidan kitoblarni saqlab qo'yishingiz mumkin."
                : "Boshqa so'z bilan qidirib ko'ring."}
            </p>
          </div>
        )}
        </section>
      </main>
      
      <footer className="relative z-10 mt-auto bg-theme-ink text-white/50 px-6 md:px-12 py-4 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-widest gap-4">
        <div>© 2024 Zakariyo Najottalim — Digital Library Ecosystem</div>
        <div className="flex gap-6">
          <span className="hover:text-white transition-colors cursor-pointer">Maxfiylik</span>
          <span className="hover:text-white transition-colors cursor-pointer">Xizmat ko'rsatish shartlari</span>
        </div>
      </footer>
    </div>
  );
}

// Subcomponent for cleaner code
const BookCard: React.FC<{ 
  book: Book; 
  isSaved: boolean; 
  onToggleSave: (id: string) => void;
  onRead: (url: string) => void;
  onDownload: (b: Book) => void;
  key?: React.Key;
}> = ({ 
  book, 
  isSaved, 
  onToggleSave, 
  onRead, 
  onDownload 
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group bg-theme-card p-5 rounded-2xl shadow-sm border border-black/5 flex flex-col hover:shadow-xl transition-all duration-300"
    >
      <div className="h-48 sm:h-56 w-full bg-slate-100 rounded-lg mb-4 flex flex-col items-center justify-center relative overflow-hidden group/cover border border-slate-200">
        <div className="absolute top-4 left-4 text-slate-300">
          <FileText size={48} strokeWidth={1} />
        </div>
        <h4 className="font-serif text-center font-bold text-slate-700 relative z-10 px-4 line-clamp-4 leading-snug">{book.title}</h4>
        
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/cover:opacity-100 flex items-center justify-center transition-opacity flex-col gap-2 z-20 backdrop-blur-sm">
          <button 
            onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(book.title + ' site:ziyouz.com OR site:ziyouz.uz')}`, '_blank')}
            className="bg-white text-theme-ink px-6 py-2 rounded-full text-xs font-bold uppercase tracking-tighter hover:bg-theme-accent hover:text-white transition-colors cursor-pointer"
          >
            Google'dan izlash
          </button>
          <button 
            onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(book.title + ' audiokitob')}`, '_blank')}
            className="bg-white text-theme-ink px-6 py-2 rounded-full text-xs font-bold uppercase tracking-tighter hover:bg-theme-accent hover:text-white transition-colors cursor-pointer"
          >
            Audio tinglash
          </button>
        </div>
      </div>
      
      <h4 className="font-serif border-none text-lg font-bold text-theme-ink mb-1 truncate">{book.title}</h4>
      <p className="text-xs text-theme-muted mb-4 italic truncate">{book.author}</p>
      
      <div className="mt-auto flex justify-between items-center">
        <button 
          onClick={() => onDownload(book)}
          className="flex items-center gap-1 text-[10px] font-bold uppercase border border-black/10 px-3 py-1.5 rounded-md hover:bg-theme-ink hover:text-white transition-colors cursor-pointer"
        >
          Yuklash
        </button>
        <button 
          onClick={() => onToggleSave(book.id)}
          className={`hover:scale-110 transition-transform cursor-pointer ${isSaved ? 'text-theme-accent' : 'text-theme-ink'}`}
          title={isSaved ? "Saqlanganlardan olib tashlash" : "Saqlash"}
        >
          <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}

