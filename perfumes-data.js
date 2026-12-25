/* ==========================================================
   ملف بيانات العطور — المكان الوحيد اللي تعدل فيه العطور
   ----------------------------------------------------------
   عشان تضيف عطر: انسخ أي عطر تحت وغيّر القيم.
   الحقول:
     id        : رقم مميز لكل عطر (مايتكررش)
     name      : الاسم بالعربي (اللي يظهر للعميل)
     latin     : الاسم الأصلي (اختياري، يظهر تحته بخط صغير)
     price     : سعر الحجم الكبير 100 مل (رقم بدون فواصل)
     available : العطر متوفر ولا لأ — true متوفر / false غير متوفر
     gender    : التصنيف — men رجالي / women حريمي
     sizes     : لكل حجم 30 / 50 / 100 مل:
                   price     : السعر (رقم بدون فواصل)
                   available : الحجم متوفر ولا لأ — true / false
                 الحجم اللي available بتاعه false يظهر معطّل عند العميل
                 ومش بيتضاف للسلة خالص.
     img       : مسار الصورة (مثال: images/p1.jpg)
     cat       : القسم — wood / oriental / fresh / sweet
     size      : الحجم (مثال: 100 مل)
     notes     : النوتات العطرية
     desc      : وصف قصير بالعربي
   ----------------------------------------------------------
   الأسعار تقديرية للسوق المصري وقابلة للتعديل من هنا بس.
   ========================================================== */

window.PERFUME_CATEGORIES = [
  { key: 'all',      ar: 'الكل',   en: 'All' },
  { key: 'wood',     ar: 'خشبية',  en: 'Woody' },
  { key: 'oriental', ar: 'شرقية',  en: 'Oriental' },
  { key: 'fresh',    ar: 'منعشة',  en: 'Fresh' },
  { key: 'sweet',    ar: 'حلوة',   en: 'Sweet' },
  { key: 'boozy',    ar: 'خمرية',  en: 'Boozy' }
];

window.PERFUME_GENDERS = [
  { key: 'women', ar: 'حريمي',  en: 'Women' },
  { key: 'men',   ar: 'رجالي',  en: 'Men' }
];

// العطور اللي تظهر في الصفحة الرئيسية (بالترتيب) — غيّر الأرقام بس
window.PERFUME_FEATURED = [1, 3, 43];

window.PERFUMES = [
  {
    id: 1,
    gender: 'men',
    available: true,
    name: 'بلو دي شانيل',
    latin: 'Blue De Chanel',
    price: 1200,
    sizes: {
      30:  { price: 600, available: true },
      50:  { price: 850, available: true },
      100: { price: 1200, available: true }
    },
    img: 'images/products/d1.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'برغموت، ليمون، خشب الأرز',
    desc: 'عطر خشبي عطري بلمسة حمضية منعشة، مناسب للنهار والشغل ويفضل معاك طول اليوم.',
    notesEn: 'Bergamot, lemon, cedarwood',
    descEn: 'A woody aromatic with a fresh citrus edge, made for daytime and the office, and it stays with you all day.'
  },
  {
    id: 2,
    gender: 'women',
    available: true,
    name: 'باكارات روج 540',
    latin: 'Baccarat Rouge 540',
    price: 2800,
    sizes: {
      30:  { price: 1400, available: true },
      50:  { price: 2000, available: true },
      100: { price: 2800, available: true }
    },
    img: 'images/products/d2.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'زعفران، ياسمين، عنبر',
    desc: 'شرقي زهري دافئ بلمسة زعفران وعنبر، ثابت وقوي وبيتعلق في المكان.',
    notesEn: 'Saffron, jasmine, amber',
    descEn: 'A warm oriental floral with saffron and amber, strong and long-lasting, it fills the room.'
  },
  {
    id: 3,
    gender: 'men',
    available: true,
    name: 'سترونجر ويذ يو',
    latin: 'Stronger With You',
    price: 1100,
    sizes: {
      30:  { price: 550, available: true },
      50:  { price: 800, available: true },
      100: { price: 1100, available: true }
    },
    img: 'images/products/d3.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'فانيليا، كستناء، توابل',
    desc: 'شرقي حلو بلمسة فانيليا وتوابل، مناسب للخروجات والسهرات القريبة.',
    notesEn: 'Vanilla, chestnut, spices',
    descEn: 'A sweet oriental with vanilla and spice, made for outings and close evenings.'
  },
  {
    id: 4,
    gender: 'men',
    available: true,
    name: 'توم فورد توباكو فانيل',
    latin: 'Tom Ford Tobacco Vanille',
    price: 3200,
    sizes: {
      30:  { price: 1600, available: true },
      50:  { price: 2300, available: true },
      100: { price: 3200, available: true }
    },
    img: 'images/products/d4.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'تبغ، فانيليا، توابل',
    desc: 'شرقي حار غني بالتبغ والفانيليا، عطر سهرات بيدفي الجو حواليك.',
    notesEn: 'Tobacco, vanilla, spices',
    descEn: 'A rich spicy oriental of tobacco and vanilla, an evening scent that warms the air around you.'
  },
  {
    id: 5,
    gender: 'men',
    available: true,
    name: 'كريد أفنتوس',
    latin: 'Creed Aventus',
    price: 4500,
    sizes: {
      30:  { price: 2250, available: true },
      50:  { price: 3250, available: true },
      100: { price: 4500, available: true }
    },
    img: 'images/products/d5.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'أناناس، بتولا، مسك',
    desc: 'فواكه خشبي فخم بلمسة أناناس وبخور، من أشهر العطور الرجالي الفخمة.',
    notesEn: 'Pineapple, birch, musk',
    descEn: 'A luxurious fruity-woody blend of pineapple and incense, one of the most famous premium men\'s scents.'
  },
  {
    id: 6,
    gender: 'men',
    available: true,
    name: 'ديور سوفاج',
    latin: 'Dior Sauvage',
    price: 1400,
    sizes: {
      30:  { price: 700, available: true },
      50:  { price: 1000, available: true },
      100: { price: 1400, available: true }
    },
    img: 'images/products/d6.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، فلفل، أمبروكسان',
    desc: 'عطري حار منعش بلمسة برغموت وفلفل، خفيف ومناسب لكل يوم.',
    notesEn: 'Bergamot, pepper, ambroxan',
    descEn: 'A fresh spicy aromatic with bergamot and pepper, light enough for every day.'
  },
  {
    id: 7,
    gender: 'men',
    available: true,
    name: 'إيف سان لوران واي',
    latin: 'YSL Y',
    price: 1300,
    sizes: {
      30:  { price: 650, available: true },
      50:  { price: 950, available: true },
      100: { price: 1300, available: true }
    },
    img: 'images/products/d7.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'تفاح، زنجبيل، خشب',
    desc: 'عطري خشبي حديث بلمسة تفاح وزنجبيل، شبابي وسهل الاستخدام.',
    notesEn: 'Apple, ginger, wood',
    descEn: 'A modern woody aromatic with apple and ginger, young and easy to wear.'
  },
  {
    id: 8,
    gender: 'men',
    available: true,
    name: 'فيرزاتشي إيروس',
    latin: 'Versace Eros',
    price: 1000,
    sizes: {
      30:  { price: 500, available: true },
      50:  { price: 700, available: true },
      100: { price: 1000, available: true }
    },
    img: 'images/products/d8.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'نعناع، تفاح أخضر، فانيليا',
    desc: 'عطري شرقي بلمسة نعناع وفانيليا، حيوي وبيجيب انتباه.',
    notesEn: 'Mint, green apple, vanilla',
    descEn: 'An aromatic oriental with mint and vanilla, lively and attention-grabbing.'
  },
  {
    id: 9,
    gender: 'men',
    available: true,
    name: 'أكوا دي جيو أرماني',
    latin: 'Giorgio Armani Acqua di Gio',
    price: 1500,
    sizes: {
      30:  { price: 750, available: true },
      50:  { price: 1100, available: true },
      100: { price: 1500, available: true }
    },
    img: 'images/products/d9.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، نيرولي، مسك',
    desc: 'منعش مائي خفيف، من أشهر عطور الصيف في مصر وبيستخدم كل يوم.',
    notesEn: 'Bergamot, neroli, musk',
    descEn: 'A light aquatic fresh scent, one of Egypt\'s best-loved summer fragrances for everyday wear.'
  },
  {
    id: 10,
    gender: 'men',
    available: true,
    name: 'أرماني كود',
    latin: 'Giorgio Armani Code',
    price: 1900,
    sizes: {
      30:  { price: 950, available: true },
      50:  { price: 1350, available: true },
      100: { price: 1900, available: true }
    },
    img: 'images/products/d10.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'ليمون، زهر البرتقال، تونكا',
    desc: 'شرقي دافئ أنيق بلمسة ليمون وتونكا، مناسب للمساء والمناسبات.',
    notesEn: 'Lemon, orange blossom, tonka',
    descEn: 'An elegant warm oriental with lemon and tonka, right for evenings and occasions.'
  },
  {
    id: 11,
    gender: 'men',
    available: true,
    name: 'ديور هوم إنتنس',
    latin: 'Dior Homme Intense',
    price: 2600,
    sizes: {
      30:  { price: 1300, available: true },
      50:  { price: 1850, available: true },
      100: { price: 2600, available: true }
    },
    img: 'images/products/d11.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'لافندر، إيريس، خشب الأرز',
    desc: 'خشبي ناعم بلمسة لافندر وإيريس، راقي وثابت وبيستخدم في الشغل.',
    notesEn: 'Lavender, iris, cedarwood',
    descEn: 'A soft woody scent with lavender and iris, refined and long-lasting for work days.'
  },
  {
    id: 12,
    gender: 'men',
    available: true,
    name: 'بولغاري مان إن بلاك',
    latin: 'Bvlgari Man In Black',
    price: 1700,
    sizes: {
      30:  { price: 850, available: true },
      50:  { price: 1200, available: true },
      100: { price: 1700, available: true }
    },
    img: 'images/products/d12.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'روم، تبغ، جلد',
    desc: 'شرقي حار بلمسة تبغ وجلد، عطر مسائي قوي وحضوره عالي.',
    notesEn: 'Rum, tobacco, leather',
    descEn: 'A spicy oriental with tobacco and leather, a strong evening scent with real presence.'
  },
  {
    id: 13,
    gender: 'men',
    available: true,
    name: 'جوتشي جيلتي هوم',
    latin: 'Gucci Guilty Homme',
    price: 1600,
    sizes: {
      30:  { price: 800, available: true },
      50:  { price: 1150, available: true },
      100: { price: 1600, available: true }
    },
    img: 'images/products/d13.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'لافندر، ليمون، باتشولي',
    desc: 'شرقي عصري بلمسة لافندر وباتشولي، بيناسب الشباب والخروجات.',
    notesEn: 'Lavender, lemon, patchouli',
    descEn: 'A modern oriental with lavender and patchouli, a good fit for younger wear and nights out.'
  },
  {
    id: 14,
    gender: 'men',
    available: true,
    name: 'برادا لونا روسا أوشن',
    latin: 'Prada Luna Rossa Ocean',
    price: 1800,
    sizes: {
      30:  { price: 900, available: true },
      50:  { price: 1300, available: true },
      100: { price: 1800, available: true }
    },
    img: 'images/products/d14.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، لافندر، أمبر',
    desc: 'منعش بحري بلمسة لافندر، خفيف ونضيف وبيستخدم صيف وشتا.',
    notesEn: 'Bergamot, lavender, amber',
    descEn: 'A fresh marine scent with lavender, light and clean for summer and winter alike.'
  },
  {
    id: 15,
    gender: 'men',
    available: true,
    name: 'توم فورد عود وود',
    latin: 'Tom Ford Oud Wood',
    price: 3800,
    sizes: {
      30:  { price: 1900, available: true },
      50:  { price: 2750, available: true },
      100: { price: 3800, available: true }
    },
    img: 'images/products/d15.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'عود، خشب الصندل، توابل',
    desc: 'عود فخم ناعم مع خشب الصندل، من أفخم العطور الخشبية الشرقية.',
    notesEn: 'Oud, sandalwood, spices',
    descEn: 'A refined, smooth oud with sandalwood, one of the finest woody oriental scents.'
  },
  {
    id: 16,
    gender: 'men',
    available: true,
    name: 'جيرلان لوم إيديال إكستريم',
    latin: 'Guerlain L\'Homme Ideal Extreme',
    price: 2200,
    sizes: {
      30:  { price: 1100, available: true },
      50:  { price: 1600, available: true },
      100: { price: 2200, available: true }
    },
    img: 'images/products/d16.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'لوز، تبغ، باتشولي',
    desc: 'خشبي حلو بلمسة لوز وتبغ، دافي وثابت في الجو البارد.',
    notesEn: 'Almond, tobacco, patchouli',
    descEn: 'A sweet woody scent with almond and tobacco, warm and lasting in cold weather.'
  },
  {
    id: 17,
    gender: 'men',
    available: true,
    name: 'مونت بلانك إكسبلورر',
    latin: 'Montblanc Explorer',
    price: 1300,
    sizes: {
      30:  { price: 650, available: true },
      50:  { price: 950, available: true },
      100: { price: 1300, available: true }
    },
    img: 'images/products/d17.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'برغموت، فيتيفر، باتشولي',
    desc: 'خشبي عطري بلمسة برغموت وفيتيفر، شبابي وعملي لكل يوم.',
    notesEn: 'Bergamot, vetiver, patchouli',
    descEn: 'A woody aromatic with bergamot and vetiver, young and practical for every day.'
  },
  {
    id: 18,
    gender: 'men',
    available: true,
    name: 'بربري مستر',
    latin: 'Burberry Mr.',
    price: 1500,
    sizes: {
      30:  { price: 750, available: true },
      50:  { price: 1100, available: true },
      100: { price: 1500, available: true }
    },
    img: 'images/products/d18.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'جريب فروت، خشب الأرز، مسك',
    desc: 'خشبي نظيف بلمسة جريب فروت، هادي وأنيق وبيستخدم في الشغل.',
    notesEn: 'Grapefruit, cedarwood, musk',
    descEn: 'A clean woody scent with grapefruit, quiet and elegant for the office.'
  },
  {
    id: 19,
    gender: 'men',
    available: true,
    name: 'هوجو بوس بوتلد',
    latin: 'Hugo Boss Bottled',
    price: 1400,
    sizes: {
      30:  { price: 700, available: true },
      50:  { price: 1000, available: true },
      100: { price: 1400, available: true }
    },
    img: 'images/products/d19.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'تفاح، قرفة، خشب الصندل',
    desc: 'من أشهر العطور الرجالي، تفاح وقرفة على خشب دافي، لكل وقت.',
    notesEn: 'Apple, cinnamon, sandalwood',
    descEn: 'One of the best-known men\'s scents: apple and cinnamon over warm wood, for any time of day.'
  },
  {
    id: 20,
    gender: 'men',
    available: true,
    name: 'لاليك إنكر نوار',
    latin: 'Lalique Encre Noire',
    price: 1200,
    sizes: {
      30:  { price: 600, available: true },
      50:  { price: 850, available: true },
      100: { price: 1200, available: true }
    },
    img: 'images/products/d20.jpg',
    cat: 'wood',
    size: '100 مل',
    notes: 'فيتيفر، خشب، مسك',
    desc: 'خشبي أرضي غامق بلمسة فيتيفر، لللي بيحب الروائح الهادية والغامقة.',
    notesEn: 'Vetiver, wood, musk',
    descEn: 'A dark earthy woody scent with vetiver, for anyone who likes calm, deep fragrances.'
  },
  {
    id: 21,
    gender: 'men',
    available: true,
    name: 'نينو سيروتي 1881',
    latin: 'Cerruti 1881',
    price: 800,
    sizes: {
      30:  { price: 400, available: true },
      50:  { price: 600, available: true },
      100: { price: 800, available: true }
    },
    img: 'images/products/d21.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'برغموت، ياسمين، خشب',
    desc: 'كلاسيك منعش بلمسة برغموت وياسمين، خفيف وسعره مناسب.',
    notesEn: 'Bergamot, jasmine, wood',
    descEn: 'A fresh classic with bergamot and jasmine, light and well priced.'
  },
  {
    id: 22,
    gender: 'men',
    available: true,
    name: 'لاكوست إسينشال',
    latin: 'Lacoste Essential',
    price: 900,
    sizes: {
      30:  { price: 450, available: true },
      50:  { price: 650, available: true },
      100: { price: 900, available: true }
    },
    img: 'images/products/d22.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'طماطم ورقية، حمضيات، خشب',
    desc: 'منعش رياضي بلمسة حمضيات، مناسب للجيم والخروجات السريعة.',
    notesEn: 'Leafy tomato, citrus, wood',
    descEn: 'A fresh sporty scent with citrus, right for the gym and quick outings.'
  },
  {
    id: 23,
    gender: 'men',
    available: true,
    name: 'ديور جادور هوم سبورت',
    latin: 'Dior Homme Sport',
    price: 2400,
    sizes: {
      30:  { price: 1200, available: true },
      50:  { price: 1750, available: true },
      100: { price: 2400, available: true }
    },
    img: 'images/products/d23.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'ليمون، زنجبيل، خشب الأرز',
    desc: 'منعش حار بلمسة ليمون وزنجبيل، خفيف وبيتحمل طول اليوم.',
    notesEn: 'Lemon, ginger, cedarwood',
    descEn: 'A fresh spicy blend of lemon and ginger, light and it lasts through the day.'
  },
  {
    id: 24,
    gender: 'men',
    available: true,
    name: 'أراميس بيرفيوم',
    latin: 'Aramis Perfume',
    price: 2000,
    sizes: {
      30:  { price: 1000, available: true },
      50:  { price: 1450, available: true },
      100: { price: 2000, available: true }
    },
    img: 'images/products/d24.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'جلد، توابل، خشب',
    desc: 'شرقي كلاسيكي بلمسة جلد وتوابل، رجولي وقوي وحضوره واضح.',
    notesEn: 'Leather, spices, wood',
    descEn: 'A classic oriental with leather and spice, masculine and strong with clear presence.'
  },
  {
    id: 25,
    gender: 'women',
    available: true,
    name: 'شانيل نمبر ٥',
    latin: 'Chanel No.5',
    price: 3500,
    sizes: {
      30:  { price: 1750, available: true },
      50:  { price: 2500, available: true },
      100: { price: 3500, available: true }
    },
    img: 'images/products/d25.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'ياسمين، ورد، خشب الصندل',
    desc: 'الكلاسيك النسائي الأشهر، زهري ناعم بلمسة ياسمين وورد.',
    notesEn: 'Jasmine, rose, sandalwood',
    descEn: 'The most famous women\'s classic: a soft floral of jasmine and rose.'
  },
  {
    id: 26,
    gender: 'women',
    available: true,
    name: 'ميس ديور',
    latin: 'Miss Dior',
    price: 2800,
    sizes: {
      30:  { price: 1400, available: true },
      50:  { price: 2000, available: true },
      100: { price: 2800, available: true }
    },
    img: 'images/products/d26.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'ورد، بيوني، مسك',
    desc: 'زهري حلو بلمسة ورد ومسك، رقيق وأنيق وبيستخدم كل يوم.',
    notesEn: 'Rose, peony, musk',
    descEn: 'A sweet floral with rose and musk, delicate and elegant for every day.'
  },
  {
    id: 27,
    gender: 'women',
    available: true,
    name: 'جادور ديور',
    latin: 'J\'adore Dior',
    price: 3000,
    sizes: {
      30:  { price: 1500, available: true },
      50:  { price: 2150, available: true },
      100: { price: 3000, available: true }
    },
    img: 'images/products/d27.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'ياسمين، ورد، فواكه',
    desc: 'زهري فخم بلمسة ياسمين وفواكه، من أشهر عطور الستات في مصر.',
    notesEn: 'Jasmine, rose, fruits',
    descEn: 'A luxurious floral with jasmine and fruit, one of Egypt\'s best-known women\'s scents.'
  },
  {
    id: 28,
    gender: 'women',
    available: true,
    name: 'كوكو شانيل مادمازيل',
    latin: 'Coco Mademoiselle',
    price: 3300,
    sizes: {
      30:  { price: 1650, available: true },
      50:  { price: 2400, available: true },
      100: { price: 3300, available: true }
    },
    img: 'images/products/d28.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'برتقال، ورد، باتشولي',
    desc: 'شرقي زهري جذاب بلمسة برتقال وباتشولي، ثابت وحضوره قوي.',
    notesEn: 'Orange, rose, patchouli',
    descEn: 'An attractive oriental floral with orange and patchouli, long-lasting with strong presence.'
  },
  {
    id: 29,
    gender: 'women',
    available: true,
    name: 'لانكوم لا في إست بيل',
    latin: 'Lancome La Vie Est Belle',
    price: 2400,
    sizes: {
      30:  { price: 1200, available: true },
      50:  { price: 1750, available: true },
      100: { price: 2400, available: true }
    },
    img: 'images/products/d29.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'إيريس، برالين، فانيليا',
    desc: 'حلو ناعم بلمسة إيريس وبرالين، من أكتر العطور النسائية مبيعاً.',
    notesEn: 'Iris, praline, vanilla',
    descEn: 'A soft sweet scent of iris and praline, one of the best-selling women\'s fragrances.'
  },
  {
    id: 30,
    gender: 'women',
    available: true,
    name: 'مارك جاكوبس ديزي',
    latin: 'Marc Jacobs Daisy',
    price: 1800,
    sizes: {
      30:  { price: 900, available: true },
      50:  { price: 1300, available: true },
      100: { price: 1800, available: true }
    },
    img: 'images/products/d30.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'فراولة برية، بنفسج، مسك',
    desc: 'منعش رقيق بلمسة فراولة وبنفسج، خفيف ومناسب للصيف.',
    notesEn: 'Wild strawberry, violet, musk',
    descEn: 'A light fresh scent with strawberry and violet, delicate and made for summer.'
  },
  {
    id: 31,
    gender: 'women',
    available: true,
    name: 'فيكتوريا سيكريت بومبشل',
    latin: 'Victoria\'s Secret Bombshell',
    price: 1500,
    sizes: {
      30:  { price: 750, available: true },
      50:  { price: 1100, available: true },
      100: { price: 1500, available: true }
    },
    img: 'images/products/d31.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'بشنب، فواكه، خشب',
    desc: 'منعش فواكهي بلمسة بشنب، شبابي وحيوي وبيناسب النهار.',
    notesEn: 'Peach, fruits, wood',
    descEn: 'A fresh fruity scent with peach, young and lively for daytime.'
  },
  {
    id: 32,
    gender: 'women',
    available: true,
    name: 'كارولينا هيريرا جود جيرل',
    latin: 'Carolina Herrera Good Girl',
    price: 2600,
    sizes: {
      30:  { price: 1300, available: true },
      50:  { price: 1850, available: true },
      100: { price: 2600, available: true }
    },
    img: 'images/products/d32.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'لوز، قهوة، تونكا',
    desc: 'حلو جذاب بلمسة لوز وقهوة، عطر سهرات وحضوره قوي.',
    notesEn: 'Almond, coffee, tonka',
    descEn: 'A sweet, attention-grabbing blend of almond and coffee, an evening scent with strong presence.'
  },
  {
    id: 33,
    gender: 'women',
    available: true,
    name: 'إيف سان لوران مون باريس',
    latin: 'YSL Mon Paris',
    price: 2700,
    sizes: {
      30:  { price: 1350, available: true },
      50:  { price: 1950, available: true },
      100: { price: 2700, available: true }
    },
    img: 'images/products/d33.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'فراولة، ورد، باتشولي',
    desc: 'حلو فواكهي بلمسة فراولة وورد، رومانسي وثابت.',
    notesEn: 'Strawberry, rose, patchouli',
    descEn: 'A sweet fruity scent with strawberry and rose, romantic and long-lasting.'
  },
  {
    id: 34,
    gender: 'women',
    available: true,
    name: 'جوتشي بلوم',
    latin: 'Gucci Bloom',
    price: 2500,
    sizes: {
      30:  { price: 1250, available: true },
      50:  { price: 1800, available: true },
      100: { price: 2500, available: true }
    },
    img: 'images/products/d34.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'توبروز، ياسمين، مسك',
    desc: 'زهري أبيض ناعم بلمسة توبروز وياسمين، رقيق ونضيف.',
    notesEn: 'Tuberose, jasmine, musk',
    descEn: 'A soft white floral with tuberose and jasmine, delicate and clean.'
  },
  {
    id: 35,
    gender: 'women',
    available: true,
    name: 'دولتشي غابانا لايت بلو',
    latin: 'D&G Light Blue',
    price: 1700,
    sizes: {
      30:  { price: 850, available: true },
      50:  { price: 1200, available: true },
      100: { price: 1700, available: true }
    },
    img: 'images/products/d35.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'ليمون، تفاح، خشب الأرز',
    desc: 'منعش حمضي بلمسة ليمون وتفاح، من أشهر عطور الصيف النسائية.',
    notesEn: 'Lemon, apple, cedarwood',
    descEn: 'A fresh citrus scent with lemon and apple, one of the best-known women\'s summer fragrances.'
  },
  {
    id: 36,
    gender: 'women',
    available: true,
    name: 'برادا كاندي',
    latin: 'Prada Candy',
    price: 2200,
    sizes: {
      30:  { price: 1100, available: true },
      50:  { price: 1600, available: true },
      100: { price: 2200, available: true }
    },
    img: 'images/products/d36.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'كراميل، مسك، فانيليا',
    desc: 'حلو كراميل دافي، عطر شتوي بيدفي الجو وبيمشي معاك.',
    notesEn: 'Caramel, musk, vanilla',
    descEn: 'A warm sweet caramel scent for winter that wraps you and stays with you.'
  },
  {
    id: 37,
    gender: 'women',
    available: true,
    name: 'أرماني سي',
    latin: 'Giorgio Armani Si',
    price: 2300,
    sizes: {
      30:  { price: 1150, available: true },
      50:  { price: 1650, available: true },
      100: { price: 2300, available: true }
    },
    img: 'images/products/d37.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'كشمش أسود، ورد، فانيليا',
    desc: 'شرقي زهري أنيق بلمسة كشمش وورد، راقي وثابت.',
    notesEn: 'Blackcurrant, rose, vanilla',
    descEn: 'An elegant oriental floral with blackcurrant and rose, refined and long-lasting.'
  },
  {
    id: 38,
    gender: 'women',
    available: true,
    name: 'نارسيسو رودريغيز فور هير',
    latin: 'Narciso Rodriguez For Her',
    price: 2100,
    sizes: {
      30:  { price: 1050, available: true },
      50:  { price: 1500, available: true },
      100: { price: 2100, available: true }
    },
    img: 'images/products/d38.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'مسك، زهر البرتقال، باتشولي',
    desc: 'مسكي ناعم بلمسة زهر البرتقال، هادي وجذاب وبيستخدم في الشغل.',
    notesEn: 'Musk, orange blossom, patchouli',
    descEn: 'A soft musky scent with orange blossom, calm and attractive for work days.'
  },
  {
    id: 39,
    gender: 'women',
    available: true,
    name: 'شانيل شانس أو تندر',
    latin: 'Chanel Chance Eau Tendre',
    price: 2900,
    sizes: {
      30:  { price: 1450, available: true },
      50:  { price: 2100, available: true },
      100: { price: 2900, available: true }
    },
    img: 'images/products/d39.jpg',
    cat: 'fresh',
    size: '100 مل',
    notes: 'جريب فروت، ياسمين، مسك',
    desc: 'منعش زهري خفيف بلمسة جريب فروت وياسمين، رقيق جداً للنهار.',
    notesEn: 'Grapefruit, jasmine, musk',
    descEn: 'A light fresh floral with grapefruit and jasmine, very delicate for daytime.'
  },
  {
    id: 40,
    gender: 'women',
    available: true,
    name: 'توم فورد بلاك أورشيد',
    latin: 'Tom Ford Black Orchid',
    price: 3400,
    sizes: {
      30:  { price: 1700, available: true },
      50:  { price: 2450, available: true },
      100: { price: 3400, available: true }
    },
    img: 'images/products/d40.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'أورشيد أسود، توابل، شوكولاتة',
    desc: 'شرقي غامق فخم بلمسة أورشيد وتوابل، للسهرات والمناسبات الكبيرة.',
    notesEn: 'Black orchid, spices, chocolate',
    descEn: 'A dark luxurious oriental with orchid and spice, for evenings and big occasions.'
  },
  {
    id: 41,
    gender: 'men',
    available: true,
    name: 'ديور سوفاج إليزيه',
    latin: 'Dior Sauvage Elixir',
    price: 3900,
    sizes: {
      30:  { price: 1950, available: true },
      50:  { price: 2800, available: true },
      100: { price: 3900, available: true }
    },
    img: 'images/products/d41.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'قرفة، لافندر، عسل',
    desc: 'نسخة أقوى وأثقل من سوفاج، بلمسة قرفة وعسل، للسهرات.',
    notesEn: 'Cinnamon, lavender, honey',
    descEn: 'A stronger, heavier take on Sauvage with cinnamon and honey, for evenings.'
  },
  {
    id: 42,
    gender: 'women',
    available: true,
    name: 'جوتشي فورايت',
    latin: 'Gucci Flora Gorgeous Gardenia',
    price: 2000,
    sizes: {
      30:  { price: 1000, available: true },
      50:  { price: 1450, available: true },
      100: { price: 2000, available: true }
    },
    img: 'images/products/d42.jpg',
    cat: 'sweet',
    size: '100 مل',
    notes: 'جاردينيا، كمثرى، براون سكر',
    desc: 'زهري حلو ناعم بلمسة جاردينيا، بناتي ورقيق ومحبوب في مصر.',
    notesEn: 'Gardenia, pear, brown sugar',
    descEn: 'A soft sweet floral with gardenia, gentle and much loved in Egypt.'
  },

  {
    id: 43,
    gender: 'men',
    available: true,
    name: 'مضاوي',
    latin: 'Madawi — Arabian Oud',
    price: 11000,
    sizes: {
      30:  { price: 0, available: false },
      50:  { price: 2800, available: true },
      100: { price: 11000, available: true }
    },
    img: 'images/products/d43.jpg',
    cat: 'oriental',
    size: '100 مل',
    notes: 'أناناس، زهرة البرتقال، باتشولي، مسك، عنبر',
    desc: 'من العربية للعود: عبير ساحر من زهرة البرتقال المنعشة على قاعدة من الباتشولي الطبيعي وفخامة العنبر الدافئ، يتوجها مزيج نادر من الفواكه الاستوائية. عطر شرقي فواكهي خشبي للجنسين.',
    notesEn: 'Pineapple, orange blossom, patchouli, musk, amber',
    descEn: 'From Arabian Oud: a captivating orange blossom opening over natural patchouli and warm amber, crowned by a rare blend of tropical fruits. A fruity woody oriental for both women and men.'
  },
  {
    id: 44,
    gender: 'men',
    available: true,
    name: 'خمرة',
    latin: 'Khamrah — Lattafa',
    price: 2400,
    sizes: {
      30:  { price: 700, available: true },
      50:  { price: 1350, available: true },
      100: { price: 2400, available: true }
    },
    img: 'images/p4.jpg',
    cat: 'boozy',
    size: '100 مل',
    notes: 'قرفة، تمر، تونكا، فانيليا، مسك',
    desc: 'عطر خمري دافئ بلمسة قرفة وتمر وتونكا على قاعدة فانيليا ومسك، حلو وثابت وبيدفي الجو حواليك في الشتا والسهرات.',
    notesEn: 'Cinnamon, dates, tonka, vanilla, musk',
    descEn: 'A warm boozy blend of cinnamon, dates and tonka over vanilla and musk. Sweet, long lasting, and made for winter evenings.'
  },
  {
    id: 45,
    gender: 'men',
    available: true,
    name: 'عود خمري',
    latin: 'Boozy Oud No 135',
    price: 3200,
    sizes: {
      30:  { price: 950, available: true },
      50:  { price: 1800, available: true },
      100: { price: 3200, available: true }
    },
    img: 'images/p2.jpg',
    cat: 'boozy',
    size: '100 مل',
    notes: 'كونياك، ورد، عود، عنبر، خشب الصندل',
    desc: 'خمرية العود: كونياك وورد طايب فوق عود ثقيل وعنبر، عطر سهرات فخم وثقيل وبيثبت على الهدوم.',
    notesEn: 'Cognac, rose, oud, amber, sandalwood',
    descEn: 'Oud in a boozy coat: cognac and rose over heavy oud and amber. A rich evening scent that clings to fabric.'
  },
  {
    id: 46,
    gender: 'women',
    available: true,
    name: 'خمرة الفانيليا',
    latin: 'Vanilla Boozy',
    price: 1900,
    sizes: {
      30:  { price: 600, available: true },
      50:  { price: 1100, available: true },
      100: { price: 1900, available: true }
    },
    img: 'images/p6.jpg',
    cat: 'boozy',
    size: '100 مل',
    notes: 'فانيليا، بلوط، كراميل، مسك أبيض',
    desc: 'فانيليا كريمية بلمسة بلوط وكراميل، خمرية ناعمة حلوة ومناسبة للخروجات المسائية.',
    notesEn: 'Vanilla, oak, caramel, white musk',
    descEn: 'Creamy vanilla with oak and caramel: a soft, sweet boozy scent for evenings out.'
  }
];
