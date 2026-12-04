// ==========================================
// STATIC ROUND 1 FRONTEND DEMO REPLIES
// Note: Per Aethermind 2026 Round 1 rules (Section 3.2 & 5.3),
// live backend and AI/API integrations are intentionally omitted
// prior to the December 11–20 build phase.
// ==========================================
function getComprehensiveFallbackMedicalReply(query, isBn) {
  const q = String(query || '').toLowerCase();

  if (q.includes('জ্বর') || q.includes('fever') || q.includes('নাপা') || q.includes('napa')) {
    return isBn
      ? "• প্রাথমিক করণীয়: শরীর কুসুম গরম পানিতে মুছে দিন এবং প্রচুর পানি, ডাবের পানি ও খাবার স্যালাইন পান করুন।\n• নিরাপদ ওষুধ: প্রাপ্তবয়স্করা জ্বরের জন্য নাপা (Paracetamol 500mg) ভরা পেটে খেতে পারেন। তবে আপনার যদি তীব্র লিভারের সমস্যা বা প্যারাসিটামলে অ্যালার্জি থাকে তবে এটি খাবেন না।\n• সতর্কতা: জ্বর ৩ দিনের বেশি থাকলে বা তীব্র মাথাব্যথা/বমি হলে দ্রুত ডাক্তার দেখান।"
      : "• First Care: Sponge the body with lukewarm water and drink plenty of water, coconut water, and ORS.\n• Safe OTC Option: Adults may take Paracetamol (Napa 500mg) after food for fever. Do NOT take it if you have severe liver disease or paracetamol allergy.\n• Warning: See a doctor promptly if fever lasts over 3 days or comes with severe vomiting.";
  }

  if (q.includes('ডেঙ্গু') || q.includes('dengue')) {
    return isBn
      ? "• ডেঙ্গুর লক্ষণ: হঠাৎ তীব্র জ্বর, চোখের পেছনে ব্যথা, শরীরে র‍্যাশ ও বমি ভাব।\n• করণীয়: প্রচুর তরল খাবার ও স্যালাইন খান এবং পূর্ণ বিশ্রামে থাকুন। শুধুমাত্র প্যারাসিটামল খান—অ্যাসপিরিন বা ব্যথানাশক ওষুধ একদম খাবেন না।\n• জরুরি: পেটে তীব্র ব্যথা বা রক্তপাত হলে দ্রুত নিকটবর্তী হাসপাতালে যান।"
      : "• Dengue Symptoms: Sudden high fever, pain behind the eyes, skin rash, and nausea.\n• What to do: Drink plenty of fluids/ORS and rest. Take only paracetamol—strictly avoid aspirin or NSAID painkillers.\n• Urgent: Go to the nearest hospital immediately if severe abdominal pain or bleeding occurs.";
  }

  if (q.includes('ডায়াবেটিস') || q.includes('প্রেসার') || q.includes('diabetes') || q.includes('pressure')) {
    return isBn
      ? "• নিয়ন্ত্রণ উপায়: প্রতিদিন অন্তত ৩০ মিনিট হাঁটুন, অতিরিক্ত লবণ, চিনি ও ভাজাপোড়া খাবার এড়িয়ে চলুন।\n• নিয়মিত চিকিৎসা: ডাক্তারের নির্ধারিত ওষুধ কখনোই নিজে থেকে বন্ধ করবেন না এবং নিয়মিত সুগার ও রক্তচাপ মাপুন।"
      : "• Control Tips: Walk briskly for at least 30 minutes daily and reduce excess salt, sugar, and fried foods.\n• Regular Care: Never stop prescribed medications on your own and monitor blood sugar and blood pressure regularly.";
  }

  if (q.includes('ডায়রিয়া') || q.includes('স্যালাইন') || q.includes('diarrhea') || q.includes('ors')) {
    return isBn
      ? "• খাবার স্যালাইন নিয়ম: আধা লিটার (৫০০ মি.লি.) ফোটানো ঠান্ডা পানিতে পুরো ১ প্যাকেট খাবার স্যালাইন গুলে প্রতিবার পাতলা পায়খানার পর পান করুন।\n• সতর্কতা: গোলানো স্যালাইন ১২ ঘণ্টার বেশি রাখবেন না এবং প্রচুর তরল খাবার দিন।"
      : "• ORS Preparation: Dissolve 1 full packet of ORS in 500 ml of clean, boiled and cooled water, and drink after every loose stool.\n• Caution: Discard mixed ORS after 12 hours and keep hydrating.";
  }

  if (q.includes('গ্যাস্ট্রিক') || q.includes('পেটে') || q.includes('gastric') || q.includes('stomach')) {
    return isBn
      ? "• করণীয়: অতিরিক্ত তেল-মসলাযুক্ত খাবার ও খালি পেটে থাকা এড়িয়ে চলুন। কুসুম গরম পানি পান করুন।\n• ওষুধ: খাওয়ার ৩০ মিনিট আগে সেকলো (Omeprazole 20mg) বা অ্যান্টাসিড সাময়িক স্বস্তি দিতে পারে। তীব্র ব্যথা থাকলে ডাক্তারের পরামর্শ নিন।"
      : "• Care Tips: Avoid spicy/oily foods and long gaps between meals. Sip lukewarm water.\n• Medicine: Omeprazole (Seclo 20mg) 30 minutes before meals or an antacid may help. Consult a doctor if severe pain persists.";
  }

  if (q.includes('গর্ভবতী') || q.includes('pregnant') || q.includes('pregnancy')) {
    return isBn
      ? "• গর্ভকালীন যত্ন: প্রতিদিন পুষ্টিকর খাবার (ডাল, ডিম, সবুজ শাকসবজি, ফল) খান এবং ডাক্তারের পরামর্শে আয়রন ও ফলিক অ্যাসিড গ্রহণ করুন।\n• বিপদ চিহ্ন: অতিরিক্ত রক্তপাত, তীব্র মাথাব্যথা, চোখে ঝাপসা দেখা বা খিঁচুনি হলে দেরি না করে হাসপাতালে যান।"
      : "• Pregnancy Care: Eat nutritious daily meals (lentils, eggs, leafy greens, fruits) and take prescribed iron and folic acid.\n• Danger Signs: Go to a hospital immediately if there is heavy bleeding, severe headache, blurred vision, or convulsions.";
  }

  return isBn
    ? "আপনার সমস্যার কথা জানানোর জন্য ধন্যবাদ। পর্যাপ্ত বিশ্রাম নিন, বিশুদ্ধ পানি পান করুন এবং লক্ষণগুলো লিখে রাখুন। সঠিক পরীক্ষা-নিরীক্ষার জন্য আপনি ডাক্তারবন্ধুর 'অনলাইন স্বাস্থ্যসেবা' বা 'অফলাইন স্বাস্থ্যসেবা' থেকে বিশেষজ্ঞ ডাক্তারের সিরিয়াল নিতে পারেন।"
    : "Thank you for sharing your symptoms. Please rest well, stay hydrated, and note down your symptoms. For an accurate diagnosis, you can book an Online or Offline specialist consultation directly in DaktarBondhu.";
}
