// ==========================================
// DOCTORS, HOSPITALS & HEALTH TIPS DATA
// ==========================================
const doctorsDB = [
  {
    id: 'doc1',
    nameBn: 'ডা. ফারহানা ইয়াসমিন',
    nameEn: 'Dr. Farhana Yasmin',
    specKey: 'heart',
    specBn: 'হৃদরোগ বিশেষজ্ঞ (Cardiologist)',
    specEn: 'Cardiologist (Heart)',
    degreeBn: 'এমবিবিএস, এমডি (কার্ডিওলজি)',
    degreeEn: 'MBBS, MD (Cardiology)',
    hospitalBn: 'সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল',
    hospitalEn: 'Sylhet MAG Osmani Medical College Hospital',
    fee: 0,
    distanceKm: 1.2,
    ratingSum: 245,
    ratingCount: 50,
    timeSlot: '05:00 PM - 09:00 PM',
    gender: 'F',
    avatarBg: 'bg-rose-100 text-rose-700',
    chamberFinished: 2,
    chamberServing: 3,
    nextOfflineSerial: 5
  },
  {
    id: 'doc2',
    nameBn: 'ডা. মাহমুদুল হাসান',
    nameEn: 'Dr. Mahmudul Hasan',
    specKey: 'kidney',
    specBn: 'কিডনি রোগ বিশেষজ্ঞ (Nephrologist)',
    specEn: 'Nephrologist (Kidney)',
    degreeBn: 'এমবিবিএস, এফসিপিএস (নেফ্রোলজি)',
    degreeEn: 'MBBS, FCPS (Nephrology)',
    hospitalBn: 'জালালাবাদ রাগীব-রাবেয়া মেডিকেল কলেজ হাসপাতাল',
    hospitalEn: 'Jalalabad Ragib-Rabeya Medical College Hospital',
    fee: 0,
    distanceKm: 2.1,
    ratingSum: 192,
    ratingCount: 40,
    timeSlot: '06:00 PM - 09:30 PM',
    gender: 'M',
    avatarBg: 'bg-sky-100 text-sky-700',
    chamberFinished: 4,
    chamberServing: 5,
    nextOfflineSerial: 7
  },
  {
    id: 'doc3',
    nameBn: 'ডা. নুসরাত জাহান',
    nameEn: 'Dr. Nusrat Jahan',
    specKey: 'skin',
    specBn: 'চর্ম ও এলার্জি বিশেষজ্ঞ (Dermatologist)',
    specEn: 'Dermatologist (Skin)',
    degreeBn: 'এমবিবিএস, ডিডিভি',
    degreeEn: 'MBBS, DDV',
    hospitalBn: 'মাউন্ট এডোরা হাসপাতাল, আখালিয়া, সিলেট',
    hospitalEn: 'Mount Adora Hospital, Akhalia, Sylhet',
    fee: 400,
    distanceKm: 1.8,
    ratingSum: 144,
    ratingCount: 30,
    timeSlot: '04:30 PM - 08:30 PM',
    gender: 'F',
    avatarBg: 'bg-amber-100 text-amber-700',
    chamberFinished: 6,
    chamberServing: 7,
    nextOfflineSerial: 9
  },
  {
    id: 'doc4',
    nameBn: 'ডা. সাইফুল ইসলাম',
    nameEn: 'Dr. Saiful Islam',
    specKey: 'child',
    specBn: 'শিশু রোগ বিশেষজ্ঞ (Pediatrician)',
    specEn: 'Pediatrician (Child Care)',
    degreeBn: 'এমবিবিএস, ডিসিএইচ',
    degreeEn: 'MBBS, DCH',
    hospitalBn: 'নর্থ ইস্ট মেডিকেল কলেজ হাসপাতাল, সিলেট',
    hospitalEn: 'North East Medical College Hospital, Sylhet',
    fee: 500,
    distanceKm: 3.4,
    ratingSum: 171,
    ratingCount: 35,
    timeSlot: '05:30 PM - 09:00 PM',
    gender: 'M',
    avatarBg: 'bg-emerald-100 text-emerald-700',
    chamberFinished: 3,
    chamberServing: 4,
    nextOfflineSerial: 6
  }
];

function getDoctorRating(doc) {
  return (doc.ratingSum / doc.ratingCount).toFixed(1);
}

function getSortedDoctors(specKey = 'all', query = '') {
  const q = query.trim().toLowerCase();
  return doctorsDB
    .filter(d => (specKey === 'all' || d.specKey === specKey))
    .filter(d => {
      if (!q) return true;
      return (
        d.nameBn.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.hospitalBn.toLowerCase().includes(q) ||
        d.hospitalEn.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      // Prioritize FREE (fee === 0) first, then nearest distance
      const aFree = a.fee === 0 ? 0 : 1;
      const bFree = b.fee === 0 ? 0 : 1;
      if (aFree !== bFree) return aFree - bFree;
      return a.distanceKm - b.distanceKm;
    });
}

const hospitalsDB = [
  {
    id: 'h1',
    nameBn: 'সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল',
    nameEn: 'Sylhet MAG Osmani Medical College Hospital',
    typeBn: 'সরকারি মেডিকেল কলেজ হাসপাতাল',
    typeEn: 'Government Medical College Hospital',
    areaBn: 'কাজলশাহ, মেডিকেল রোড, সিলেট',
    areaEn: 'Kajalshah, Medical Road, Sylhet',
    routeStepsBn: 'জিন্দাবাজার পয়েন্ট থেকে পশ্চিম দিকে মেডিকেল রোড ধরে সোজা ১.২ কি.মি. (রিকশা/গাড়িতে ৫ মিনিট)',
    routeStepsEn: 'Head west from Zindabazar Point along Medical Road for 1.2 km (5 mins by car/rickshaw)',
    badgeBn: 'সরকারি • ২৪ ঘণ্টা জরুরি',
    badgeEn: 'Govt • 24/7 Emergency',
    distanceKm: 1.2,
    etaMin: 5,
    phone: '0821-713667',
    lat: 24.9015,
    lng: 91.8535,
    mapX: 28,
    mapY: 34
  },
  {
    id: 'h2',
    nameBn: 'মাউন্ট এডোরা হাসপাতাল, আখালিয়া',
    nameEn: 'Mount Adora Hospital, Akhalia',
    typeBn: 'বেসরকারি বিশেষায়িত হাসপাতাল',
    typeEn: 'Private Specialized Hospital',
    areaBn: 'সিলেট-সুনামগঞ্জ মহাসড়ক, আখালিয়া, সিলেট',
    areaEn: 'Sylhet-Sunamganj Highway, Akhalia, Sylhet',
    routeStepsBn: 'আম্বরখানা হয়ে সুনামগঞ্জ রোড ধরে উত্তর-পশ্চিমে ১.৮ কি.মি. (৮ মিনিট)',
    routeStepsEn: 'Take Ambarkhana–Sunamganj Highway northwest for 1.8 km (8 mins drive)',
    badgeBn: 'আইসিইউ ও জরুরি সেবা',
    badgeEn: 'ICU & Emergency',
    distanceKm: 1.8,
    etaMin: 8,
    phone: '01711-000111',
    lat: 24.9122,
    lng: 91.8384,
    mapX: 72,
    mapY: 28
  },
  {
    id: 'h3',
    nameBn: 'ব্র্যাক স্বাস্থ্য কেন্দ্র, সিলেট সদর',
    nameEn: 'BRAC Health Center, Sylhet Sadar',
    typeBn: 'কমিউনিটি ও মাতৃস্বাস্থ্য কেন্দ্র',
    typeEn: 'Community & Maternal Health Center',
    areaBn: 'উপশহর মেইন রোড, ব্লক-সি, সিলেট',
    areaEn: 'Uposhohor Main Road, Block-C, Sylhet',
    routeStepsBn: 'নাইওরপুল পয়েন্ট থেকে পূর্ব দিকে উপশহর মেইন রোড ধরে ২.৩ কি.মি. (১০ মিনিট)',
    routeStepsEn: 'Head east from Naiorpul Point via Uposhohor Main Road for 2.3 km (10 mins)',
    badgeBn: 'স্বল্পমূল্যে প্রাথমিক সেবা',
    badgeEn: 'Affordable Primary Care',
    distanceKm: 2.3,
    etaMin: 10,
    phone: '01711-222333',
    lat: 24.8884,
    lng: 91.8812,
    mapX: 68,
    mapY: 74
  }
];

const healthTipsDB = {
  dengue: {
    titleBn: 'ডেঙ্গু জ্বর প্রতিরোধ ও করণীয়',
    titleEn: 'Dengue Fever Prevention & Care',
    icon: 'fa-mosquito',
    color: 'bg-rose-50 border-rose-200 text-rose-800',
    videos: [
      {
        id: 'v_dengue_1',
        titleBn: 'ডেঙ্গু হলে কী করবেন এবং কখন হাসপাতালে যাবেন?',
        titleEn: 'What to do in Dengue & when to visit a hospital?',
        duration: '01:15',
        views: '14.2K',
        scriptBn: 'ডেঙ্গু জ্বর হলে আতঙ্কিত না হয়ে প্রচুর পানি, ডাবের পানি ও খাবার স্যালাইন পান করুন। জ্বরের জন্য শুধুমাত্র প্যারাসিটামল খান, কোনো ব্যথানাশক ওষুধ খাবেন না।',
        scriptEn: 'If you have dengue fever, stay calm and drink plenty of water, coconut water, and ORS. Take only paracetamol for fever and avoid painkillers.',
        pointsBn: ['বাড়ির আশপাশে জমে থাকা পানি পরিষ্কার রাখুন', 'দিনে মশারি ব্যবহার করুন', 'পেটে তীব্র ব্যথা বা বমি হলে দ্রুত হাসপাতালে যান'],
        pointsEn: ['Clear stagnant water around your home', 'Use mosquito nets during daytime', 'Visit a hospital immediately if severe abdominal pain occurs']
      },
      {
        id: 'v_dengue_2',
        titleBn: 'এডিস মশার বংশবিস্তার রোধের সহজ উপায়',
        titleEn: 'Simple ways to stop Aedes mosquito breeding',
        duration: '00:55',
        views: '9.8K',
        scriptBn: 'ফুলের টব, অব্যবহৃত টায়ার ও ফ্রিজের নিচে জমে থাকা পানি প্রতি তিন দিন পর পর পরিষ্কার করলে এডিস মশার লার্ভা জন্মাতে পারে না।',
        scriptEn: 'Cleaning stagnant water in flower tubs, unused tires, and under refrigerators every three days prevents Aedes mosquito larvae from breeding.',
        pointsBn: ['প্রতি ৩ দিন পর জমে থাকা পানি ফেলে দিন', 'পানির ড্রাম ঢেকে রাখুন'],
        pointsEn: ['Empty stagnant water every 3 days', 'Keep water drums tightly covered']
      },
      {
        id: 'v_dengue_3',
        titleBn: 'ডেঙ্গুর বিপদ চিহ্নগুলো চিনে রাখুন',
        titleEn: 'Recognize Dengue warning signs early',
        duration: '01:05',
        views: '11.2K',
        scriptBn: 'জ্বর কমে যাওয়ার পরও যদি প্রচণ্ড দুর্বলতা, বমি, মাড়ি বা নাক দিয়ে রক্ত পড়া কিংবা হাত-পা ঠান্ডা হয়ে আসে, তবে দেরি না করে হাসপাতালে ভর্তি হন।',
        scriptEn: 'Even after fever subsides, if severe weakness, persistent vomiting, gum or nose bleeding, or cold hands occur, get hospitalized immediately.',
        pointsBn: ['জ্বর কমার পরবর্তী ৪৮ ঘণ্টা খুব সতর্ক থাকুন', 'রক্তের প্লাটিলেট ও সিবিসি পরীক্ষা করান'],
        pointsEn: ['Stay extra alert during the 48 hours after fever drops', 'Get a CBC blood test as advised']
      }
    ]
  },
  period: {
    titleBn: 'পিরিয়ড ও মাসিক স্বাস্থ্য সচেতনতা',
    titleEn: 'Period & Menstrual Health Care',
    icon: 'fa-calendar-heart',
    color: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-800',
    videos: [
      {
        id: 'v_per_1',
        titleBn: 'পিরিয়ডের সময় পরিষ্কার-পরিচ্ছন্নতা ও প্যাড ব্যবহার',
        titleEn: 'Menstrual hygiene & safe pad usage',
        duration: '01:00',
        views: '19.4K',
        scriptBn: 'পিরিয়ডের সময় প্রতি চার থেকে ছয় ঘণ্টা পর পর স্যানিটারি প্যাড পরিবর্তন করুন। পুরনো বা অপরিষ্কার কাপড় ব্যবহার করলে জীবাণু সংক্রমণ হতে পারে।',
        scriptEn: 'Change your sanitary pad every 4 to 6 hours during your period. Using unwashed or old cloth can cause serious infections.',
        pointsBn: ['প্রতি ৪-৬ ঘণ্টা পর প্যাড বদলান', 'ব্যবহৃত প্যাড কাগজে মুড়িয়ে ডাস্টবিনে ফেলুন'],
        pointsEn: ['Change pads every 4–6 hours', 'Wrap used pads properly and dispose in a bin']
      },
      {
        id: 'v_per_2',
        titleBn: 'পিরিয়ডের পেট ব্যথা কমানোর ঘরোয়া ও নিরাপদ উপায়',
        titleEn: 'Safe ways to relieve period cramps',
        duration: '01:10',
        views: '16.7K',
        scriptBn: 'তলপেটে ব্যথা হলে কুসুম গরম পানির সেঁক নিন, পর্যাপ্ত পানি পান করুন এবং হালকা বিশ্রাম নিন। ব্যথা অসহনীয় হলে ডাক্তারের পরামর্শে ওষুধ খান।',
        scriptEn: 'For lower abdominal cramps, apply a warm water compress, drink plenty of warm water, and rest. Consult a doctor if pain becomes severe.',
        pointsBn: ['তলপেটে গরম পানির ব্যাগ দিয়ে সেঁক দিন', 'আয়রনসমৃদ্ধ খাবার যেমন কচুশাক, ডাল ও ডিম খান'],
        pointsEn: ['Use a warm compress on the lower abdomen', 'Eat iron-rich foods like leafy greens, lentils, and eggs']
      },
      {
        id: 'v_per_3',
        titleBn: 'অনিয়মিত পিরিয়ড বা অতিরিক্ত রক্তপাত হলে করণীয়',
        titleEn: 'What to do for irregular periods or heavy bleeding',
        duration: '01:05',
        views: '13.5K',
        scriptBn: 'প্রতি মাসে পিরিয়ডের তারিখ খাতায় বা ফোনে লিখে রাখুন। খুব বেশি রক্তপাত হলে বা দুই-তিন মাস পিরিয়ড বন্ধ থাকলে দ্রুত স্ত্রীরোগ বিশেষজ্ঞ দেখান।',
        scriptEn: 'Track your period dates every month. If you experience heavy bleeding or miss periods for 2 to 3 months, consult a gynecologist promptly.',
        pointsBn: ['প্রতি মাসের পিরিয়ডের তারিখ নোট রাখুন', 'লজ্জা না পেয়ে নারী ডাক্তারের পরামর্শ নিন'],
        pointsEn: ['Keep track of your monthly cycle dates', 'Consult a doctor early without hesitation']
      }
    ]
  },
  nutrition: {
    titleBn: 'পুষ্টি ও সুষম খাদ্যতালিকা',
    titleEn: 'Nutrition & Balanced Diet',
    icon: 'fa-apple-whole',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    videos: [
      {
        id: 'v_nut_1',
        titleBn: 'স্বল্প খরচে প্রতিদিনের পুষ্টিকর খাবার',
        titleEn: 'Affordable daily nutritious foods for families',
        duration: '01:10',
        views: '18.5K',
        scriptBn: 'দামি খাবারের বদলে প্রতিদিনের পাতে ডাল, রঙিন শাকসবজি, ডিম ও মৌসুমি ফল রাখলে শরীরের রোগ প্রতিরোধ ক্ষমতা অনেক বেড়ে যায়।',
        scriptEn: 'Instead of expensive foods, including lentils, leafy vegetables, eggs, and seasonal fruits in daily meals strongly boosts immunity.',
        pointsBn: ['প্রতিদিন অন্তত এক বাটি গাঢ় সবুজ শাক খান', 'পর্যাপ্ত বিশুদ্ধ পানি পান করুন'],
        pointsEn: ['Eat at least one bowl of dark leafy greens daily', 'Drink plenty of safe drinking water']
      },
      {
        id: 'v_nut_2',
        titleBn: 'রক্তশূন্যতা বা অ্যানিমিয়া দূর করার খাবার',
        titleEn: 'Foods to prevent anemia and weakness',
        duration: '01:00',
        views: '15.2K',
        scriptBn: 'শরীরে রক্ত ও শক্তি বাড়াতে লালশাক, কচুশাক, কলিজা, ডিম ও ছোট মাছ খান। খাওয়ার পর লেবু বা আমলকী খেলে শরীর সহজে আয়রন শোষণ করতে পারে।',
        scriptEn: 'To boost blood and energy, eat red spinach, taro leaves, liver, eggs, and small fish. Adding lemon or amla helps your body absorb iron better.',
        pointsBn: ['খাবারের সাথে লেবু বা ভিটামিন সি রাখুন', 'খাওয়ার ঠিক পরপরই চা বা কফি খাবেন না'],
        pointsEn: ['Pair iron-rich meals with lemon or vitamin C', 'Avoid tea or coffee immediately after meals']
      },
      {
        id: 'v_nut_3',
        titleBn: 'গর্ভবতী মা ও কিশোরীদের বিশেষ পুষ্টি যত্ন',
        titleEn: 'Special nutrition for pregnant mothers & teen girls',
        duration: '01:15',
        views: '11.4K',
        scriptBn: 'গর্ভবতী মা ও বাড়ন্ত কিশোরীদের প্রতিদিন স্বাভাবিক খাবারের পাশাপাশি এক মুঠো বাদাম, দুধ বা ডিম এবং ডাক্তারের দেওয়া আয়রন ট্যাবলেট খাওয়া জরুরি।',
        scriptEn: 'Pregnant mothers and growing adolescent girls should eat a handful of nuts, milk or eggs daily alongside prescribed iron tablets.',
        pointsBn: ['নিয়মিত আয়রন ও ফলিক অ্যাসিড খান', 'প্রতিদিন ৮-১০ গ্লাস বিশুদ্ধ পানি পান করুন'],
        pointsEn: ['Take regular iron and folic acid supplements', 'Drink 8–10 glasses of safe water daily']
      }
    ]
  },
  child_care: {
    titleBn: 'শিশু যত্ন ও টিকাদান',
    titleEn: 'Child Care & Vaccination',
    icon: 'fa-baby',
    color: 'bg-violet-50 border-violet-200 text-violet-800',
    videos: [
      {
        id: 'v_child_1',
        titleBn: 'নবজাতক ও শিশুর প্রথম ৬ মাস মায়ের দুধের গুরুত্ব',
        titleEn: 'Importance of exclusive breastfeeding for 6 months',
        duration: '01:00',
        views: '17.8K',
        scriptBn: 'জন্মের পর প্রথম ছয় মাস শিশুকে শুধু মায়ের বুকের দুধ খাওয়ান। এই সময়ে আলাদা করে পানি বা মধু দেওয়ার কোনো প্রয়োজন নেই।',
        scriptEn: 'Feed your baby exclusively breast milk for the first 6 months after birth. Do not give extra water or honey during this period.',
        pointsBn: ['জন্মের ১ ঘণ্টার মধ্যে শালদুধ দিন', '৬ মাস পর থেকে নরম খিচুড়ি ও সবজি শুরু করুন'],
        pointsEn: ['Give colostrum within 1 hour of birth', 'Start soft khichuri and mashed vegetables after 6 months']
      },
      {
        id: 'v_child_2',
        titleBn: 'শিশুর সময়মতো টিকা ও নিউমোনিয়া প্রতিরোধ',
        titleEn: 'Timely child vaccines & pneumonia prevention',
        duration: '01:05',
        views: '12.4K',
        scriptBn: 'শিশুকে মারাত্মক রোগ থেকে বাঁচাতে টিকাদান কার্ড অনুযায়ী সব টিকা সময়মতো দিন। শিশুর শ্বাস নিতে কষ্ট হলে বা বুকের পাঁজর ভেতরে দেবে গেলে দ্রুত হাসপাতালে নিন।',
        scriptEn: 'Follow the immunization card to give all vaccines on time. If your child has fast breathing or chest indrawing, rush to a hospital.',
        pointsBn: ['টিকাদান কার্ড যত্ন করে সংরক্ষণ করুন', 'শিশুকে ঠান্ডা ও ধোঁয়া থেকে দূরে রাখুন'],
        pointsEn: ['Keep the vaccination card safely', 'Keep children away from cold drafts and smoke']
      }
    ]
  },
  gastric: {
    titleBn: 'গ্যাস্ট্রিক ও পরিপাকতন্ত্রের যত্ন',
    titleEn: 'Gastric & Digestive Health',
    icon: 'fa-stomach',
    color: 'bg-orange-50 border-orange-200 text-orange-800',
    videos: [
      {
        id: 'v_gas_1',
        titleBn: 'গ্যাস্ট্রিক ও বুক জ্বালাপোড়া কমানোর সহজ অভ্যাস',
        titleEn: 'Simple habits to prevent gastric & acidity',
        duration: '00:55',
        views: '20.1K',
        scriptBn: 'দীর্ঘক্ষণ খালি পেটে থাকবেন না এবং অতিরিক্ত তেল-ঝাল খাবার কমিয়ে দিন। রাতে খাওয়ার অন্তত দুই ঘণ্টা পর ঘুমাতে গেলে গ্যাস্ট্রিকের সমস্যা অনেক কমে যায়।',
        scriptEn: 'Avoid staying on an empty stomach for long and cut back on oily, spicy foods. Waiting at least 2 hours after dinner before sleeping reduces acidity.',
        pointsBn: ['অল্প অল্প করে সময়মতো খাবার খান', 'খাওয়ার পরপরই শুয়ে পড়বেন না'],
        pointsEn: ['Eat smaller meals on a regular schedule', 'Avoid lying down right after eating']
      }
    ]
  },
  diabetes: {
    titleBn: 'ডায়াবেটিস ও উচ্চ রক্তচাপ নিয়ন্ত্রণ',
    titleEn: 'Diabetes & Blood Pressure Control',
    icon: 'fa-heart-pulse',
    color: 'bg-sky-50 border-sky-200 text-sky-800',
    videos: [
      {
        id: 'v_dia_1',
        titleBn: 'ডায়াবেটিস নিয়ন্ত্রণে হাঁটা ও খাদ্যাভ্যাস',
        titleEn: 'Daily walking & diet habits to control diabetes',
        duration: '01:05',
        views: '16.1K',
        scriptBn: 'প্রতিদিন অন্তত ৩০ মিনিট দ্রুত হাঁটুন, চিনি ও মিষ্টি জাতীয় খাবার কমিয়ে শাকসবজি ও আঁশযুক্ত খাবার খান এবং নিয়মিত রক্তের সুগার পরীক্ষা করুন।',
        scriptEn: 'Walk briskly for at least 30 minutes daily, cut down sugar and sweets, eat fiber-rich vegetables, and check your blood sugar regularly.',
        pointsBn: ['প্রতিদিন ৩০ মিনিট হাঁটুন', 'নিয়মিত ওষুধ ও সুগার পরীক্ষা বজায় রাখুন'],
        pointsEn: ['Walk 30 minutes every day', 'Continue prescribed medicines and regular sugar checks']
      },
      {
        id: 'v_dia_2',
        titleBn: 'উচ্চ রক্তচাপ নিয়ন্ত্রণে কাঁচা লবণ বর্জন',
        titleEn: 'Quit extra table salt to control blood pressure',
        duration: '00:55',
        views: '14.8K',
        scriptBn: 'ভাতের সাথে আলাদা করে কাঁচা লবণ খাওয়া পুরোপুরি বন্ধ করুন। নিয়মিত রক্তচাপ মাপুন এবং ডাক্তারের পরামর্শ ছাড়া প্রেসারের ওষুধ বন্ধ করবেন না।',
        scriptEn: 'Completely stop taking extra raw salt with rice. Check your blood pressure regularly and never stop BP medicine without medical advice.',
        pointsBn: ['পাতে কাঁচা লবণ ও চানাচুর-আচার কমান', 'মানসিক চাপমুক্ত থাকুন ও পর্যাপ্ত ঘুমান'],
        pointsEn: ['Avoid raw table salt and salty snacks', 'Manage stress and get adequate sleep']
      }
    ]
  },
  diarrhea: {
    titleBn: 'ডায়রিয়া ও খাবার স্যালাইন তৈরির নিয়ম',
    titleEn: 'Diarrhea & Proper ORS Preparation',
    icon: 'fa-droplet',
    color: 'bg-cyan-50 border-cyan-200 text-cyan-800',
    videos: [
      {
        id: 'v_dia_ors',
        titleBn: 'সঠিক নিয়মে খাবার স্যালাইন বানানো ও খাওয়ানো',
        titleEn: 'How to prepare and drink Oral Rehydration Salts (ORS)',
        duration: '01:00',
        views: '21.3K',
        scriptBn: 'আধা লিটার বিশুদ্ধ ফোটানো ঠান্ডা পানিতে এক প্যাকেট খাবার স্যালাইন ভালোভাবে গুলে নিন। প্রতিবার পাতলা পায়খানার পর পরিমাণমতো স্যালাইন পান করুন।',
        scriptEn: 'Dissolve one packet of ORS completely in half a liter of clean, boiled and cooled water. Drink ORS after every loose stool.',
        pointsBn: ['গোলানো স্যালাইন ১২ ঘণ্টার বেশি রাখবেন না', 'খাবার আগে ও পরে সাবান দিয়ে হাত ধুয়ে নিন'],
        pointsEn: ['Do not keep mixed ORS for more than 12 hours', 'Wash hands with soap before and after meals']
      }
    ]
  },
  maternal: {
    titleBn: 'মাতৃস্বাস্থ্য ও স্তন ক্যান্সার সচেতনতা',
    titleEn: 'Maternal Health & Breast Cancer Awareness',
    icon: 'fa-ribbon',
    color: 'bg-pink-50 border-pink-200 text-pink-800',
    videos: [
      {
        id: 'v_mat_1',
        titleBn: 'প্রাথমিক পর্যায়ে স্তন ক্যান্সার শনাক্তকরণ',
        titleEn: 'Early detection of breast cancer',
        duration: '01:10',
        views: '12.9K',
        scriptBn: 'প্রতি মাসে নিজে পরীক্ষা করুন। কোনো চাকা বা অস্বাভাবিক পরিবর্তন অনুভব করলে লজ্জা না পেয়ে দ্রুত মহিলা ডাক্তারের পরামর্শ নিন।',
        scriptEn: 'Perform a monthly self-exam. If you feel any lump or unusual change, consult a doctor early without hesitation.',
        pointsBn: ['প্রাথমিক পর্যায়ে ধরা পড়লে চিকিৎসা অত্যন্ত কার্যকর', 'নিয়মিত স্বাস্থ্য পরীক্ষা করান'],
        pointsEn: ['Early detection leads to highly effective treatment', 'Schedule regular health checkups']
      },
      {
        id: 'v_mat_2',
        titleBn: 'গর্ভাবস্থায় নিয়মিত চেকআপ ও বিপদ চিহ্ন',
        titleEn: 'Antenatal checkups & pregnancy warning signs',
        duration: '01:05',
        views: '15.6K',
        scriptBn: 'গর্ভাবস্থায় অন্তত চারবার স্বাস্থ্য কেন্দ্রে গিয়ে চেকআপ করান। অতিরিক্ত রক্তপাত, তীব্র মাথাব্যথা বা চোখে ঝাপসা দেখলে দেরি না করে হাসপাতালে যান।',
        scriptEn: 'Visit a health center for at least 4 antenatal checkups during pregnancy. Seek emergency care if heavy bleeding, severe headache, or blurred vision occurs.',
        pointsBn: ['গর্ভাবস্থায় ভারী কাজ এড়িয়ে চলুন', 'নিরাপদ প্রসবের জন্য নিকটবর্তী হাসপাতাল ঠিক রাখুন'],
        pointsEn: ['Avoid heavy lifting during pregnancy', 'Plan delivery at a well-equipped health facility']
      }
    ]
  }
};