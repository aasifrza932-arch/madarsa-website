import { CourseItem, StatItem, FAQItem, DonationCategory, GalleryImage } from '../types';

export const MADARSA_INFO = {
  nameUrdu: 'مدرسہ رضویہ تیغیہ اکرام العلوم',
  nameEnglish: 'MADARSA RAZWIYA TEGHIYA IKRAMUL ULOOM',
  locationUrdu: 'سیکٹر 8، نوئیڈا، اتر پردیش - 201301 (پاس C-96)',
  locationEnglish: 'Sector 8, Noida, Uttar Pradesh – 201301 (Near C-96)',
  phone: '+91 7737704023',
  phoneClean: '917737704023',
  whatsappUrl: 'https://wa.me/917737704023',
  principalUrdu: 'حافظ تاجگیر اشفاقی',
  principalEnglish: 'HAFIZ TAJGIR ASHFAQI',
  principalTitleUrdu: 'صدر المدرسین',
  principalTitleEnglish: 'Sadarul Mudarrisin / Principal',
  morningTime: '7:00 AM – 10:00 AM',
  afternoonTime: '2:00 PM – 4:00 PM',
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
  taglineUrdu: 'قرآن کی تعلیم، دین کی روشنی، بہتر مستقبل',
  taglineEnglish: 'Quranic Education • Islamic Knowledge • Character Building',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Madarsa+Razwiya+Teghiya+Ikramul+Uloom+Sector+8+Noida',
};

export const STATS: StatItem[] = [
  {
    count: 50,
    suffix: '+',
    labelUrdu: 'مقامی طلبہ',
    labelEnglish: 'Local Students',
    icon: 'Users',
  },
  {
    count: 10,
    suffix: '',
    labelUrdu: 'ہاسٹل میں مقیم طلبہ',
    labelEnglish: 'Hostel Resident Students',
    icon: 'Home',
  },
  {
    count: 2,
    suffix: ' Sessions',
    labelUrdu: 'روزانہ تعلیمی اوقات',
    labelEnglish: 'Daily Study Sessions',
    icon: 'Clock',
  },
  {
    count: 100,
    suffix: '%',
    labelUrdu: 'دینی و اخلاقی تربیت',
    labelEnglish: 'Islamic Education & Morals',
    icon: 'Award',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'quran-nazra',
    titleUrdu: 'قرآنِ ناظرہ',
    titleEnglish: 'Quran Nazra',
    icon: 'BookOpen',
    descriptionUrdu: 'قرآن مجید کو صحیح مخارج اور تجوید کے قواعد کے ساتھ پڑھنا سکھایا جاتا ہے۔',
    descriptionEnglish: 'Learn to read the Holy Quran accurately with proper Tajweed rules and correct pronunciation.',
    detailsUrdu: [
      'مخارج اور تجوید کی بنیادی اور جدید مشق',
      'حروف کی پہچان اور درست ادائیگی',
      'روزانہ تلاوت کا اہتمام اور نگرانی',
      'بچوں اور بالغان کے لیے آسان طریقہ تعلیم'
    ],
    detailsEnglish: [
      'Basic and advanced practice of Tajweed rules',
      'Identification of letters and precise pronunciation (Makharij)',
      'Daily supervised Quran recitation',
      'Easy and structured teaching method for all age groups'
    ],
    recommendedAge: 'All ages starting 5+ years'
  },
  {
    id: 'quran-hifz',
    titleUrdu: 'قرآنِ حفظ',
    titleEnglish: 'Quran Hifz',
    icon: 'BookmarkCheck',
    descriptionUrdu: 'طلبہ کو مکمل قرآن مجید حفظ کرنے کی معیاری اور منظم تعلیم دی جاتی ہے۔',
    descriptionEnglish: 'Comprehensive memorization program for the Holy Quran under expert Hafiz supervision.',
    detailsUrdu: [
      'روزانہ سبق (سابقی اور منزل) کی باقاعدہ دہرائی',
      'حفظ کے بعد تجوید و لحن کا خاص خیال',
      'ہاسٹل کے طلبہ کے لیے خصوصی مطالعہ ٹائم',
      'توجہ اور اخلاقی تربیت کے ساتھ حفظ'
    ],
    detailsEnglish: [
      'Systematic daily lessons, revisions (Manzil & Sabqi)',
      'Focus on Tajweed and rhythmic recitation post-memorization',
      'Dedicated study hours for residential hostel students',
      'Personal attention and spiritual mentoring'
    ],
    recommendedAge: '7 to 18 years'
  },
  {
    id: 'urdu-reading',
    titleUrdu: 'اردو ریڈنگ',
    titleEnglish: 'Urdu Reading',
    icon: 'FileText',
    descriptionUrdu: 'اردو زبان پڑھنے کی بنیادی اور جدید تعلیم فراہم کی جاتی ہے۔',
    descriptionEnglish: 'Foundational and fluent Urdu reading skills for understanding Islamic literature.',
    detailsUrdu: [
      'حروفِ تہجی کی پہچان اور جوڑ توڑ',
      'اردو قاعدہ اور بنیادی دینی کتب کا مطالعہ',
      'روانی کے ساتھ اردو کتابیں پڑھنے کی مشق'
    ],
    detailsEnglish: [
      'Alphabet recognition and word blending',
      'Urdu primer and elementary Islamic book readings',
      'Fluent reading exercises for daily understanding'
    ],
    recommendedAge: '5+ years'
  },
  {
    id: 'urdu-writing',
    titleUrdu: 'اردو رائٹنگ',
    titleEnglish: 'Urdu Writing',
    icon: 'PenTool',
    descriptionUrdu: 'اردو خوبصورت خطاطی اور خوشخطی سے لکھنے کی مشق کرائی جاتی ہے۔',
    descriptionEnglish: 'Urdu handwriting practice, calligraphy basics, and expressive written exercises.',
    detailsUrdu: [
      'خوشخطی (Calligraphy) اور صاف لکھنے کی مشق',
      'املا اور قواعد کی درستگی',
      'روزانہ کاپی رائٹنگ اور جملے سازی'
    ],
    detailsEnglish: [
      'Neat handwriting and calligraphy practice',
      'Dictation, spelling accuracy, and grammar basics',
      'Daily copybook exercises and sentence construction'
    ],
    recommendedAge: '6+ years'
  },
  {
    id: 'namaz',
    titleUrdu: 'نماز',
    titleEnglish: 'Namaz & Prayer Practical',
    icon: 'HeartHandshake',
    descriptionUrdu: 'نماز کا مکمل طریقہ، وضو کے فرائض اور ضروری دعائیں سکھائی جاتی ہیں۔',
    descriptionEnglish: 'Practical training on performing Namaz, Wudu rules, Sunnahs, and daily supplications.',
    detailsUrdu: [
      'وضو اور غسل کے فرائض و سنن',
      'پانچوں وقت کی نماز کا عملی طریقہ',
      'تکبیرِ اولیٰ، قعدہ، التحیات اور دعائے قنوت یاد کرنا'
    ],
    detailsEnglish: [
      'Obligations (Fard) and Sunnahs of Wudu & Ghusl',
      'Step-by-step practical training of 5 daily prayers',
      'Memorization of Tashahhud, Durood Ibrahim, and Dua Qunoot'
    ],
    recommendedAge: 'All ages'
  },
  {
    id: 'islamic-kalme',
    titleUrdu: 'اسلامی کلمے',
    titleEnglish: 'Islamic Kalme',
    icon: 'Sparkles',
    descriptionUrdu: 'ضروری چھ اسلامی کلمے مع ترجمہ اور مفہوم یاد کرائے جاتے ہیں۔',
    descriptionEnglish: 'Memorization and understanding of the 6 Islamic Kalimas with word-by-word meanings.',
    detailsUrdu: [
      'چھوں کلمے (Tayyaba, Shahadat, Tamjeed, Tauheed, Astaghfar, Rad-de-Kufr)',
      'صحیح عربی تلفظ اور اردو ترجمہ',
      'ایمانیات اور عقائد کی بنیادی معلومات'
    ],
    detailsEnglish: [
      'All Six Kalimas with proper phonetic accuracy',
      'Urdu & English meanings to instill firm faith (Aqeedah)',
      'Basic Islamic tenets and beliefs'
    ],
    recommendedAge: '5+ years'
  },
  {
    id: 'basic-masail',
    titleUrdu: 'بنیادی مسائل و احکام',
    titleEnglish: 'Basic Islamic Masail',
    icon: 'BookMarked',
    descriptionUrdu: 'روزمرہ زندگی، طہارت، حلال و حرام اور اسلامی آداب سکھائے جاتے ہیں۔',
    descriptionEnglish: 'Essential daily Islamic jurisprudence, cleanliness rules, halal/haram ethics, and etiquette.',
    detailsUrdu: [
      'طہارت، کھانے پینے اور سونے جاگنے کے آداب',
      'والدین، اساتذہ اور پڑوسیوں کے حقوق',
      'روزمرہ کی ضروری مسنون دعائیں'
    ],
    detailsEnglish: [
      'Cleanliness, dining etiquette, sleeping and waking manners',
      'Rights of parents, teachers, elders, and neighbors',
      'Daily Sunnah supplications (Masnoon Duas)'
    ],
    recommendedAge: '7+ years'
  }
];

export const FAQS: FAQItem[] = [
  {
    questionUrdu: 'کیا مدرسے میں قرآن حفظ کی تعلیم ہوتی ہے؟',
    questionEnglish: 'Does the madarsa offer Quran Hifz (memorization)?',
    answerUrdu: 'جی ہاں، مدرسہ رضویہ تیغیہ میں بچوں کے لیے منظم اور تجوید کے ساتھ قرآن حفظ کی تعلیم فراہم کی جاتی ہے۔',
    answerEnglish: 'Yes, we provide structured Quran Hifz (memorization) classes with proper Tajweed under experienced Hafiz teachers.'
  },
  {
    questionUrdu: 'کیا باہر سے آنے والے طلبہ کے لیے رہائش ہے؟',
    questionEnglish: 'Is hostel and food available for outstation students?',
    answerUrdu: 'جی ہاں، باہر سے آنے والے طلبہ کے لیے مدرسے کے اندر محفوظ ہاسٹل، رہائش اور معیاری کھانے کا مکمل انتظام موجود ہے۔ اس وقت تقریباً 10 طلبہ مقیم ہیں۔',
    answerEnglish: 'Yes, we provide safe hostel accommodation and nutritious daily meals for outstation students. Currently, about 10 students reside in the hostel.'
  },
  {
    questionUrdu: 'مدرسے کے تعلیمی اوقات کیا ہیں؟',
    questionEnglish: 'What are the daily class study timings?',
    answerUrdu: 'مدرسے کی کلاسز دو شفٹوں میں ہوتی ہیں: صبح 7:00 بجے سے 10:00 بجے تک اور دوپہر 2:00 بجے سے 4:00 بجے تک۔',
    answerEnglish: 'Classes run in two daily sessions: Morning 7:00 AM – 10:00 AM and Afternoon 2:00 PM – 4:00 PM.'
  },
  {
    questionUrdu: 'مدرسے میں کون کون سے مضامین سکھائے جاتے ہیں؟',
    questionEnglish: 'What subjects and courses are taught?',
    answerUrdu: 'قرآن ناظرہ، قرآن حفظ، اردو ریڈنگ و رائٹنگ، نماز کی عملی مشق، اسلامی کلمے اور بنیادی اسلامی مسائل و اخلاقیات۔',
    answerEnglish: 'Quran Nazra, Quran Hifz, Urdu Reading & Writing, Practical Namaz, 6 Islamic Kalimas, and Essential Islamic Masail & Ethics.'
  },
  {
    questionUrdu: 'داخلہ لینے کا کیا طریقہ کار ہے؟',
    questionEnglish: 'How can parents enroll their children for admission?',
    answerUrdu: 'داخلے کے لیے آپ نوئیڈا سیکٹر 8 میں مدرسہ تشریف لا سکتے ہیں یا فون نمبر +91 7737704023 یا واٹس ایپ پر براہ راست رابطہ کر سکتے ہیں۔',
    answerEnglish: 'Parents can visit Madarsa in Sector 8 Noida near C-96 or call/WhatsApp us directly at +91 7737704023 for instant admission guidance.'
  }
];

export const DONATION_ITEMS: DonationCategory[] = [
  {
    id: 'financial',
    titleUrdu: 'مالی تعاون',
    titleEnglish: 'Financial Contribution',
    icon: 'Coins',
    descriptionUrdu: 'طلبا کے کھانے، تعلیمی اخراجات اور مدرسے کے ضروری اخراجات کے لیے۔'
  },
  {
    id: 'mats',
    titleUrdu: 'چٹائی',
    titleEnglish: 'Prayer Mats',
    icon: 'Grid',
    descriptionUrdu: 'کلاس رومز اور صفوں کے لیے صاف چٹائیاں۔'
  },
  {
    id: 'carpets',
    titleUrdu: 'قالین',
    titleEnglish: 'Prayer Carpets',
    icon: 'Maximize2',
    descriptionUrdu: 'تلاوت اور عبادت کے لیے قالین۔'
  },
  {
    id: 'quran-copies',
    titleUrdu: 'قرآن مجید',
    titleEnglish: 'Holy Quran Copies',
    icon: 'BookOpen',
    descriptionUrdu: 'طلبہ کے لیے نئے اور صاف قرآن پاک کے نسخے۔'
  },
  {
    id: 'urdu-books',
    titleUrdu: 'اردو کی کتابیں',
    titleEnglish: 'Urdu Books & Primers',
    icon: 'BookMarked',
    descriptionUrdu: 'قاعدے، اردو ادب اور دینی معلومات کی کتابیں۔'
  },
  {
    id: 'rehal',
    titleUrdu: 'رحل',
    titleEnglish: 'Rehal (Quran Stands)',
    icon: 'Layers',
    descriptionUrdu: 'قرآن مجید رکھنے کے لیے لکڑی کے خوبصورت رحل۔'
  }
];

export const GALLERY_ITEMS: GalleryImage[] = [
  {
    id: 'g1',
    titleUrdu: 'مدرسہ رضویہ تیغیہ اکرام العلوم',
    titleEnglish: 'Madarsa Front View & Entrance',
    category: 'madarsa',
    icon: 'Building2'
  },
  {
    id: 'g2',
    titleUrdu: 'کلاس روم اور تعلیمی ماحول',
    titleEnglish: 'Classroom & Quranic Study Circle',
    category: 'classroom',
    icon: 'GraduationCap'
  },
  {
    id: 'g3',
    titleUrdu: 'قرآن ناظرہ و حفظ کلاس',
    titleEnglish: 'Quran Recitation Session',
    category: 'quran',
    icon: 'BookOpen'
  },
  {
    id: 'g4',
    titleUrdu: 'ہاسٹل اور طلبہ کی رہائش',
    titleEnglish: 'Hostel Resident Rooms',
    category: 'hostel',
    icon: 'Home'
  }
];
