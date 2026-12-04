// ==========================================
// MAIN VIEW DISPATCHER & STARTUP
// ==========================================
function renderCurrentView() {
  switch (state.view) {
    case 'auth':
      renderAuthView();
      break;
    case 'home':
      renderHomeView();
      break;
    case 'online_hub':
      renderOnlineHubView();
      break;
    case 'emergency':
      renderEmergencyView();
      break;
    case 'doctors':
      renderDoctorsView();
      break;
    case 'doctor_detail':
      renderDoctorDetailView();
      break;
    case 'booking':
      renderBookingView();
      break;
    case 'ai_chat':
      renderAiChatView();
      break;
    case 'hospitals':
      renderHospitalsView();
      break;
    case 'health_tips':
      renderHealthTipsView();
      break;
    case 'medicine':
      renderMedicineView();
      break;
    default:
      renderAuthView();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
  updateStaticChromes();
  renderCurrentView();
});