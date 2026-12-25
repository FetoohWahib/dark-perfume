/* ==========================================================
   ملف بيانات العطور — المكان الوحيد اللي تعدل فيه العطور
   ----------------------------------------------------------
   عشان تضيف عطر: انسخ أي عطر تحت وغيّر القيم.
   الحقول:
     id     : رقم مميز لكل عطر (مايتكررش)
     name   : الاسم بالعربي (اللي يظهر للعميل)
     latin  : الاسم الأصلي (اختياري، يظهر تحته بخط صغير)
     price  : السعر بالجنيه (رقم بدون فواصل)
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
    name: 'بلو دي شانيل',
    latin: 'Blue De Chanel',
    price: 1200,
    img: 'images/p1.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'برغموت، ليمون، خشب الأرز',
    desc: 'عطر خشبي عطري بلمسة حمضية منعشة، مناسب للنهار والشغل ويفضل معاك طول اليوم.'
  },
  {
    id: 2,
    name: 'باكارات روج 540',
    latin: 'Baccarat Rouge 540',
    price: 2800,
    img: 'images/p2.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'زعفران، ياسمين، عنبر',
    desc: 'شرقي زهري دافئ بلمسة زعفران وعنبر، ثابت وقوي وبيتعلق في المكان.'
  },
  {
    id: 3,
    name: 'سترونجر ويذ يو',
    latin: 'Stronger With You',
    price: 1100,
    img: 'images/p3.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'فانيليا، كستناء، توابل',
    desc: 'شرقي حلو بلمسة فانيليا وتوابل، مناسب للخروجات والسهرات القريبة.'
  },
  {
    id: 4,
    name: 'توم فورد توباكو فانيل',
    latin: 'Tom Ford Tobacco Vanille',
    price: 3200,
    img: 'images/p4.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'تبغ، فانيليا، توابل',
    desc: 'شرقي حار غني بالتبغ والفانيليا، عطر سهرات بيدفي الجو حواليك.'
  },
  {
    id: 5,
    name: 'كريد أفنتوس',
    latin: 'Creed Aventus',
    price: 4500,
    img: 'images/p5.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'أناناس، بتولا، مسك',
    desc: 'فواكه خشبي فخم بلمسة أناناس وبخور، من أشهر العطور الرجالي الفخمة.'
  },
  {
    id: 6,
    name: 'ديور سوفاج',
    latin: 'Dior Sauvage',
    price: 1400,
    img: 'images/p6.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، فلفل، أمبروكسان',
    desc: 'عطري حار منعش بلمسة برغموت وفلفل، خفيف ومناسب لكل يوم.'
  },
  {
    id: 7,
    name: 'إيف سان لوران واي',
    latin: 'YSL Y',
    price: 1300,
    img: 'images/p7.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'تفاح، زنجبيل، خشب',
    desc: 'عطري خشبي حديث بلمسة تفاح وزنجبيل، شبابي وسهل الاستخدام.'
  },
  {
    id: 8,
    name: 'فيرزاتشي إيروس',
    latin: 'Versace Eros',
    price: 1000,
    img: 'images/p8.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'نعناع، تفاح أخضر، فانيليا',
    desc: 'عطري شرقي بلمسة نعناع وفانيليا، حيوي وبيجيب انتباه.'
  }
];
