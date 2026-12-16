// SAMPLE ("Namuna") content for the owner demo.
// Every value here is a placeholder. Replace it with real data from Greenwich before production,
// or set DEMO.on = false to hide every demo section (the site then shows only confirmed facts).

export const DEMO = {
  on: true,

  contact: {
    address: "Chilonzor tumani, [koʻcha nomi], [uy raqami]",
    landmark: "Moʻljal: [yaqin metro bekati yoki taniqli joy]",
    hours: [["Dushanba – Shanba", "08:00 – 20:00"], ["Yakshanba", "Dam olish kuni"]],
    telegram: "@greenwich_edu",
    instagram: "@greenwich.education",
    // Real Yandex Maps search link; it opens a search, not a fixed point, so it is safe before the exact address is known.
    mapUrl: "https://yandex.uz/maps/10335/tashkent/search/Greenwich%20Education%20Chilonzor/",
  },

  // Per course: level, duration, schedule, group size, monthly price, teacher index
  courses: {
    en: { level: "Beginner → IELTS", duration: "3 oy har daraja", days: "Du · Chor · Ju", time: "08:00 – 20:00 oraligʻida", group: "8–12 kishi", price: 450000, teacher: 0 },
    ru: { level: "Boshlangʻich → Erkin suhbat", duration: "3 oy har daraja", days: "Se · Pay · Sha", time: "09:00 – 19:00 oraligʻida", group: "8–12 kishi", price: 400000, teacher: 1 },
    de: { level: "A1 → B1", duration: "4 oy har daraja", days: "Du · Chor · Ju", time: "10:00 – 19:00 oraligʻida", group: "6–10 kishi", price: 500000, teacher: 2 },
    tr: { level: "A1 → B2", duration: "3 oy har daraja", days: "Se · Pay · Sha", time: "10:00 – 18:00 oraligʻida", group: "6–10 kishi", price: 450000, teacher: 3 },
    zh: { level: "HSK 1 → HSK 4", duration: "4 oy har daraja", days: "Du · Chor · Ju", time: "14:00 – 20:00 oraligʻida", group: "6–10 kishi", price: 550000, teacher: 4 },
    bux: { level: "Noldan → Mustaqil ish", duration: "3 oy", days: "Har kuni (Du – Ju)", time: "Ertalab yoki kechki guruh", group: "8–10 kishi", price: 600000, teacher: 5 },
  },

  teachers: [
    { name: "Dilnoza Rahimova", course: "en", cred: "IELTS 8.0 · CELTA", years: 7 },
    { name: "Aziza Karimova", course: "ru", cred: "Filologiya magistri", years: 9 },
    { name: "Jasur Toshmatov", course: "de", cred: "Goethe-Zertifikat C1", years: 5 },
    { name: "Malika Yusupova", course: "tr", cred: "TÖMER C1", years: 6 },
    { name: "Bekzod Aliyev", course: "zh", cred: "HSK 6 · Xitoyda taʼlim", years: 6 },
    { name: "Nodira Sobirova", course: "bux", cred: "1C sertifikatlangan mutaxassis", years: 11 },
  ],

  stats: [
    { n: 1200, suffix: "+", label: "bitiruvchi" },
    { n: 48, suffix: "", label: "oʻquvchi IELTS 7.0+ oldi" },
    { n: 12, suffix: "", label: "kishidan oshmaydigan guruh" },
    { n: 6, suffix: " yil", label: "Chilonzorda" },
  ],

  reviews: [
    { name: "Sardor A.", course: "en", result: "IELTS 7.5", text: "Speaking boʻyicha eng koʻp yordam berdi. Har hafta mock test boʻlgani uchun imtihonda hayajonlanmadim." },
    { name: "Madina X.", course: "bux", result: "Buxgalter boʻlib ishga kirdim", text: "1C dasturini kursda real hujjatlar bilan oʻrgandim. Ishga kirganimda hammasi tanish edi." },
    { name: "Javohir R.", course: "zh", result: "HSK 4", text: "Ieroglif qoʻrqinchli tuyulgandi, lekin har dars kichik qadam bilan oʻtdi. Bir yilda HSK 4 ni topshirdim." },
    { name: "Kamola S.", course: "de", result: "Goethe B1", text: "Guruh kichik, har kim gapiradi. Germaniyaga hujjat topshirish uchun kerakli darajaga yetdim." },
  ],

  faq: [
    ["Necha yoshdan qabul qilasiz?", "Til kurslariga 10 yoshdan, Buxgalteriya va 1C kursiga 16 yoshdan qabul qilamiz."],
    ["Darajamni bilmasam nima qilaman?", "Birinchi tashrifda bepul darajani aniqlash testi oʻtkaziladi va sizga mos guruh tanlanadi."],
    ["Bepul sinov darsi bormi?", "Ha. Toʻlovdan oldin bitta darsga bepul qatnashib, ustoz va guruhni koʻrishingiz mumkin."],
    ["Toʻlov qanday?", "Har oy boshida toʻlanadi. Naqd, karta, Click yoki Payme orqali."],
    ["Darsni oʻtkazib yuborsam-chi?", "Ustoz uy vazifasi va materialni Telegram guruhida yuboradi; kerak boʻlsa qoʻshimcha dars belgilanadi."],
    ["Kurs oxirida nima beriladi?", "Har bir daraja oxirida Greenwich Education sertifikati beriladi. Buxgalteriya va 1C kursi sertifikat bilan yakunlanadi."],
  ],
};

export const fmtSum = (n) => n.toLocaleString("ru-RU").replace(/ /g, " ") + " soʻm";
