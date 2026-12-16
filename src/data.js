// Single source of truth for site content.
// RULE: only facts confirmed by Greenwich (poster, owner) or general knowledge about a language/subject.
// Unconfirmed items (price, schedule, level, duration, teachers, results) are NOT shown — visitors are sent to the phone line.

export const SITE = {
  name: "Greenwich Education",
  url: "https://greenwich-education.vercel.app",
  phones: [
    { label: "97 777 50 18", tel: "+998977775018" },
    { label: "97 777 51 18", tel: "+998977775118" },
  ],
  district: "Chilonzor tumani",
  admissions: "Sentyabr oyi uchun qabul ochildi",
};

export const COURSES = [
  {
    id: "en", slug: "ingliz-tili", code: "EN", cat: "til", name: "Ingliz tili", greet: "Hello", alt: "Salom",
    c: "#16336F", ink: "#fff", acc: "#9DB4F0", pat: "lines",
    note: "Lotin alifbosi · 26 harf",
    lede: "Dunyo bilan gaplashadigan til — Chilonzordagi markazda.",
    fact: "Ingliz tili lotin alifbosidagi 26 harfdan foydalanadi, lekin talaffuzi yozilishidan koʻp farq qiladi — shuning uchun tinglash va gapirish mashqi muhim.",
    letters: [["A", "Apple", "olma"], ["B", "Book", "kitob"], ["C", "City", "shahar"], ["F", "Friend", "doʻst"], ["L", "Language", "til"], ["S", "School", "maktab"]],
  },
  {
    id: "ru", slug: "rus-tili", code: "RU", cat: "til", name: "Rus tili", greet: "Привет", alt: "Salom",
    c: "#5A1826", ink: "#fff", acc: "#EBA3AF", pat: "constr",
    note: "Kirill alifbosi · 33 harf",
    lede: "Kundalik muloqot va ish uchun kerakli til.",
    fact: "Rus tili kirill alifbosidagi 33 harfdan foydalanadi. Oʻzbek kirill yozuvini bilganlar uchun koʻp harflar tanish.",
    letters: [["Д", "Дом", "uy"], ["Б", "Брат", "aka"], ["Ж", "Жизнь", "hayot"], ["Ш", "Школа", "maktab"], ["Я", "Язык", "til"], ["К", "Книга", "kitob"]],
  },
  {
    id: "de", slug: "nemis-tili", code: "DE", cat: "til", name: "Nemis tili", greet: "Hallo", alt: "Salom",
    c: "#22252C", ink: "#fff", acc: "#D9A23E", pat: "bauhaus",
    note: "26 harf + Ä Ö Ü ß",
    lede: "Aniq grammatika, aniq tuzilish — nemis tili.",
    fact: "Nemis tili lotin alifbosiga Ä, Ö, Ü umlautlari va ß harfini qoʻshadi. Barcha otlar bosh harf bilan yoziladi.",
    letters: [["A", "Apfel", "olma"], ["B", "Buch", "kitob"], ["F", "Freund", "doʻst"], ["S", "Schule", "maktab"], ["Ü", "Übung", "mashq"], ["ß", "Straße", "koʻcha"]],
  },
  {
    id: "tr", slug: "turk-tili", code: "TR", cat: "til", name: "Turk tili", greet: "Merhaba", alt: "Salom",
    c: "#0D4847", ink: "#fff", acc: "#86D1C4", pat: "star",
    note: "Lotin alifbosi · 29 harf",
    lede: "Oʻzbek tiliga yaqin turkiy til — tanish soʻzlar bilan.",
    fact: "Turk tili ham oʻzbek tili kabi turkiy tillar oilasiga kiradi va lotin alifbosidagi 29 harfdan foydalanadi.",
    letters: [["A", "Arkadaş", "doʻst"], ["Ç", "Çay", "choy"], ["Ş", "Şehir", "shahar"], ["K", "Kitap", "kitob"], ["İ", "İş", "ish"], ["Ğ", "Dağ", "togʻ"]],
  },
  {
    id: "zh", slug: "xitoy-tili", code: "ZH", cat: "til", name: "Xitoy tili", greet: "你好", alt: "Salom",
    c: "#17191F", ink: "#fff", acc: "#E0533B", pat: "enso",
    note: "Ierogliflar · pinyin bilan",
    lede: "Ierogliflar va ohanglar — yangi dunyo eshigi.",
    fact: "Xitoy tilida harflar oʻrniga ierogliflar ishlatiladi; talaffuz lotin harflaridagi pinyin yozuvi va toʻrtta ohang bilan oʻrganiladi.",
    letters: [["你", "nǐ", "sen"], ["好", "hǎo", "yaxshi"], ["学", "xué", "oʻrganmoq"], ["中", "zhōng", "oʻrta"], ["文", "wén", "yozuv"], ["书", "shū", "kitob"]],
  },
  {
    id: "bux", slug: "buxgalteriya-1c", code: "1C", cat: "kasb", name: "Buxgalteriya va 1C", short: "Buxgalteriya + 1C", greet: "Debet", alt: "Kredit",
    c: "#0A2550", ink: "#fff", acc: "#D4A04A", pat: "ledger",
    note: "Nazariy bilim · Amaliyot · Sertifikat",
    lede: "Hisobning tili — qogʻozda va 1C dasturida.",
    fact: "Buxgalteriya hisobi ikki tomonlama yozuvga asoslanadi: har bir operatsiya bir hisobning debetida va boshqasining kreditida aks etadi. 1C dasturida esa operatsiya hujjat orqali kiritiladi va avtomatik provodkaga aylanadi.",
    letters: [["Dt", "Debet", "hisobning chap tomoni"], ["Kt", "Kredit", "hisobning oʻng tomoni"], ["A", "Aktiv", "mablagʻlar"], ["P", "Passiv", "manbalar"], ["=", "Balans", "Aktiv = Passiv"], ["1C", "1C", "hisob dasturi"]],
    cert: true,
  },
];

export const byId = (id) => COURSES.find((c) => c.id === id);
export const bySlug = (s) => COURSES.find((c) => c.slug === s);
export const courseUrl = (c) => `/kurslar/${c.slug}/`;
