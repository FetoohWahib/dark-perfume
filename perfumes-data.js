/* ==========================================================
   ملف بيانات العطور — المكان الوحيد اللي تعدل فيه العطور
   ----------------------------------------------------------
   عشان تضيف عطر: انسخ أي عطر تحت وغيّر القيم.
   الحقول:
     id     : رقم مميز لكل عطر (مايتكررش)
     name   : الاسم بالعربي (اللي يظهر للعميل)
     latin  : الاسم الأصلي (اختياري، يظهر تحته بخط صغير)
     price  : سعر الحجم الكبير 100 مل (رقم بدون فواصل)
     available : العطر متوفر ولا لأ — true متوفر / false غير متوفر
     sizes  : لكل حجم 30 / 50 / 100 مل:
                price     : السعر (رقم بدون فواصل)
                available : الحجم متوفر ولا لأ — true / false
              الحجم اللي available بتاعه false يظهر معطّل عند العميل
              ومش بيتضاف للسلة خالص.
     img    : مسار الصورة (مثال: images/p1.jpg)
     cat    : القسم — wood / oriental / fresh / sweet
     size   : الحجم (مثال: 100 مل)
     notes  : النوتات العطرية
     desc   : وصف قصير بالعربي
   ========================================================== */

window.PERFUME_CATEGORIES = [
  { key: 'all',      ar: 'الكل',   en: 'All' },
  { key: 'wood',     ar: 'خشبية',  en: 'Woody' },
  { key: 'oriental', ar: 'شرقية',  en: 'Oriental' },
  { key: 'fresh',    ar: 'منعشة',  en: 'Fresh' },
  { key: 'sweet',    ar: 'حلوة',   en: 'Sweet' }
];

window.PERFUMES = [
  {
    id: 1,
    available: true,
    name: 'بلو دي شانيل',
    latin: 'Blue De Chanel',
    price: 1200,
    sizes: {
      30:  { price: 600, available: true },
      50:  { price: 850, available: true },
      100: { price: 1200, available: true }
    },    img: 'images/p1.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'برغموت، ليمون، خشب الأرز',
    desc: 'عطر خشبي عطري بلمسة حمضية منعشة، مناسب للنهار والشغل ويفضل معاك طول اليوم.'
  },
  {
    id: 2,
    available: true,
    name: 'باكارات روج 540',
    latin: 'Baccarat Rouge 540',
    price: 2800,
    sizes: {
      30:  { price: 1400, available: true },
      50:  { price: 2000, available: true },
      100: { price: 2800, available: true }
    },    img: 'images/p2.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'زعفران، ياسمين، عنبر',
    desc: 'شرقي زهري دافئ بلمسة زعفران وعنبر، ثابت وقوي وبيتعلق في المكان.'
  },
  {
    id: 3,
    available: true,
    name: 'سترونجر ويذ يو',
    latin: 'Stronger With You',
    price: 1100,
    sizes: {
      30:  { price: 550, available: true },
      50:  { price: 800, available: true },
      100: { price: 1100, available: true }
    },    img: 'images/p3.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'فانيليا، كستناء، توابل',
    desc: 'شرقي حلو بلمسة فانيليا وتوابل، مناسب للخروجات والسهرات القريبة.'
  },
  {
    id: 4,
    available: true,
    name: 'توم فورد توباكو فانيل',
    latin: 'Tom Ford Tobacco Vanille',
    price: 3200,
    sizes: {
      30:  { price: 1600, available: true },
      50:  { price: 2300, available: true },
      100: { price: 3200, available: true }
    },    img: 'images/p4.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'تبغ، فانيليا، توابل',
    desc: 'شرقي حار غني بالتبغ والفانيليا، عطر سهرات بيدفي الجو حواليك.'
  },
  {
    id: 5,
    available: true,
    name: 'كريد أفنتوس',
    latin: 'Creed Aventus',
    price: 4500,
    sizes: {
      30:  { price: 2250, available: true },
      50:  { price: 3200, available: true },
      100: { price: 4500, available: true }
    },    img: 'images/p5.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'أناناس، بتولا، مسك',
    desc: 'فواكه خشبي فخم بلمسة أناناس وبخور، من أشهر العطور الرجالي الفخمة.'
  },
  {
    id: 6,
    available: true,
    name: 'ديور سوفاج',
    latin: 'Dior Sauvage',
    price: 1400,
    sizes: {
      30:  { price: 700, available: true },
      50:  { price: 1000, available: true },
      100: { price: 1400, available: true }
    },    img: 'images/p6.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، فلفل، أمبروكسان',
    desc: 'عطري حار منعش بلمسة برغموت وفلفل، خفيف ومناسب لكل يوم.'
  },
  {
    id: 7,
    available: true,
    name: 'إيف سان لوران واي',
    latin: 'YSL Y',
    price: 1300,
    sizes: {
      30:  { price: 650, available: true },
      50:  { price: 950, available: true },
      100: { price: 1300, available: true }
    },    img: 'images/p7.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'تفاح، زنجبيل، خشب',
    desc: 'عطري خشبي حديث بلمسة تفاح وزنجبيل، شبابي وسهل الاستخدام.'
  },
  {
    id: 8,
    available: true,
    name: 'فيرزاتشي إيروس',
    latin: 'Versace Eros',
    price: 1000,
    sizes: {
      30:  { price: 500, available: true },
      50:  { price: 750, available: true },
      100: { price: 1000, available: true }
    },    img: 'images/p8.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'نعناع، تفاح أخضر، فانيليا',
    desc: 'عطري شرقي بلمسة نعناع وفانيليا، حيوي وبيجيب انتباه.'
  }
];
