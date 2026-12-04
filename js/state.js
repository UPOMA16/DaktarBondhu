// ==========================================
// GLOBAL APPLICATION STATE
// ==========================================
const state = {
  lang: 'bn', // Default Bangla for rural/elderly accessibility, instant switch to English
  authMode: 'signin', // 'signin' or 'signup'
  view: 'auth', // auth, home, online_hub, emergency, doctors, doctor_detail, booking, offline_hub, ai_chat, hospitals, health_tips, tip_detail, medicine
  viewHistory: [],
  user: null,
  locationGranted: false,
  locationNameBn: 'সিলেট সদর',
  locationNameEn: 'Sylhet Sadar',
  selectedMode: 'online',
  selectedSpecialty: 'all',
  searchQuery: '',
  selectedDoctorId: null,
  selectedSlot: '08:15 PM',
  selectedPayment: 'bkash',
  paymentCompleted: false,
  activeAppointment: null,
  emergencySuggestedDocId: null,
  emSeconds: 0,
  emMuted: false,
  emVideoOn: true,
  chatHistory: [],
  isAiThinking: false,
  showAiSuggestions: true,
  isRecordingVoice: false,
  selectedHospitalId: 'h1',
  selectedTipCategory: 'dengue',
  medicineTab: 'schedule',
  alarmHour: 9,
  alarmMinute: 0,
  alarmPeriod: 'AM',
  medicines: [
    {
      id: 1,
      nameBn: 'নাপা',
      nameEn: 'Napa',
      fullLabelBn: 'নাপা (Paracetamol 500mg)',
      fullLabelEn: 'Napa (Paracetamol 500mg)',
      time: '09:00 AM',
      days: 5,
      alertType: 'voice',
      taken: false
    },
    {
      id: 2,
      nameBn: 'সেকলো',
      nameEn: 'Seclo',
      fullLabelBn: 'সেকলো (Omeprazole 20mg)',
      fullLabelEn: 'Seclo (Omeprazole 20mg)',
      time: '08:00 PM',
      days: 14,
      alertType: 'voice',
      taken: false
    }
  ]
};