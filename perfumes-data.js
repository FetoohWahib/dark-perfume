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
  { key: 'sweet',    ar: 'حلوة',   en: 'Sweet' }
];

window.PERFUME_GENDERS = [
  { key: 'women', ar: 'حريمي',  en: 'Women' },
  { key: 'men',   ar: 'رجالي',  en: 'Men' }
];

// العطور اللي تظهر في الصفحة الرئيسية (بالترتيب) — غيّر الأرقام بس
window.PERFUME_FEATURED = [1, 3, 43];

window.PERFUMES = [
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
    desc: 'من العربية للعود: عبير ساحر من زهرة البرتقال المنعشة على قاعدة من الباتشولي الطبيعي وفخامة العنبر الدافئ، يتوجها مزيج نادر من الفواكه الاستوائية. عطر شرقي فواكهي خشبي للجنسين.'
  },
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
    desc: 'عطر خشبي عطري بلمسة حمضية منعشة، مناسب للنهار والشغل ويفضل معاك طول اليوم.'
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
    desc: 'شرقي زهري دافئ بلمسة زعفران وعنبر، ثابت وقوي وبيتعلق في المكان.'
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
    desc: 'شرقي حلو بلمسة فانيليا وتوابل، مناسب للخروجات والسهرات القريبة.'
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
    desc: 'شرقي حار غني بالتبغ والفانيليا، عطر سهرات بيدفي الجو حواليك.'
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
    desc: 'فواكه خشبي فخم بلمسة أناناس وبخور، من أشهر العطور الرجالي الفخمة.'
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
    desc: 'عطري حار منعش بلمسة برغموت وفلفل، خفيف ومناسب لكل يوم.'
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
    desc: 'عطري خشبي حديث بلمسة تفاح وزنجبيل، شبابي وسهل الاستخدام.'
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
    desc: 'عطري شرقي بلمسة نعناع وفانيليا، حيوي وبيجيب انتباه.'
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
    desc: 'منعش مائي خفيف، من أشهر عطور الصيف في مصر وبيستخدم كل يوم.'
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
    desc: 'شرقي دافئ أنيق بلمسة ليمون وتونكا، مناسب للمساء والمناسبات.'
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
    desc: 'خشبي ناعم بلمسة لافندر وإيريس، راقي وثابت وبيستخدم في الشغل.'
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
    desc: 'شرقي حار بلمسة تبغ وجلد، عطر مسائي قوي وحضوره عالي.'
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
    desc: 'شرقي عصري بلمسة لافندر وباتشولي، بيناسب الشباب والخروجات.'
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
    desc: 'منعش بحري بلمسة لافندر، خفيف ونضيف وبيستخدم صيف وشتا.'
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
    desc: 'عود فخم ناعم مع خشب الصندل، من أفخم العطور الخشبية الشرقية.'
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
    desc: 'خشبي حلو بلمسة لوز وتبغ، دافي وثابت في الجو البارد.'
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
    desc: 'خشبي عطري بلمسة برغموت وفيتيفر، شبابي وعملي لكل يوم.'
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
    desc: 'خشبي نظيف بلمسة جريب فروت، هادي وأنيق وبيستخدم في الشغل.'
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
    desc: 'من أشهر العطور الرجالي، تفاح وقرفة على خشب دافي، لكل وقت.'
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
    desc: 'خشبي أرضي غامق بلمسة فيتيفر، لللي بيحب الروائح الهادية والغامقة.'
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
    desc: 'كلاسيك منعش بلمسة برغموت وياسمين، خفيف وسعره مناسب.'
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
    desc: 'منعش رياضي بلمسة حمضيات، مناسب للجيم والخروجات السريعة.'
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
    desc: 'منعش حار بلمسة ليمون وزنجبيل، خفيف وبيتحمل طول اليوم.'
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
    desc: 'شرقي كلاسيكي بلمسة جلد وتوابل، رجولي وقوي وحضوره واضح.'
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
    desc: 'الكلاسيك النسائي الأشهر، زهري ناعم بلمسة ياسمين وورد.'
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
    desc: 'زهري حلو بلمسة ورد ومسك، رقيق وأنيق وبيستخدم كل يوم.'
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
    desc: 'زهري فخم بلمسة ياسمين وفواكه، من أشهر عطور الستات في مصر.'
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
    desc: 'شرقي زهري جذاب بلمسة برتقال وباتشولي، ثابت وحضوره قوي.'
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
    desc: 'حلو ناعم بلمسة إيريس وبرالين، من أكتر العطور النسائية مبيعاً.'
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
    desc: 'منعش رقيق بلمسة فراولة وبنفسج، خفيف ومناسب للصيف.'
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
    desc: 'منعش فواكهي بلمسة بشنب، شبابي وحيوي وبيناسب النهار.'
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
    desc: 'حلو جذاب بلمسة لوز وقهوة، عطر سهرات وحضوره قوي.'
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
    desc: 'حلو فواكهي بلمسة فراولة وورد، رومانسي وثابت.'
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
    desc: 'زهري أبيض ناعم بلمسة توبروز وياسمين، رقيق ونضيف.'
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
    desc: 'منعش حمضي بلمسة ليمون وتفاح، من أشهر عطور الصيف النسائية.'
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
    desc: 'حلو كراميل دافي، عطر شتوي بيدفي الجو وبيمشي معاك.'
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
    desc: 'شرقي زهري أنيق بلمسة كشمش وورد، راقي وثابت.'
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
    desc: 'مسكي ناعم بلمسة زهر البرتقال، هادي وجذاب وبيستخدم في الشغل.'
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
    desc: 'منعش زهري خفيف بلمسة جريب فروت وياسمين، رقيق جداً للنهار.'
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
    desc: 'شرقي غامق فخم بلمسة أورشيد وتوابل، للسهرات والمناسبات الكبيرة.'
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
    desc: 'نسخة أقوى وأثقل من سوفاج، بلمسة قرفة وعسل، للسهرات.'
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
    desc: 'زهري حلو ناعم بلمسة جاردينيا، بناتي ورقيق ومحبوب في مصر.'
  },
];
