// ==========================================
// NAVIGATION & CHROME HELPERS
// ==========================================
function updateStaticChromes() {
  const isBn = state.lang === 'bn';
  const logoEl = document.getElementById('status-app-logo');
  if (logoEl && !logoEl.innerHTML && typeof renderDaktarBondhuLogoSvg === 'function') {
    logoEl.innerHTML = renderDaktarBondhuLogoSvg('w-6 h-5');
  }
  const brandEl = document.getElementById('status-app-brand');
  if (brandEl) brandEl.textContent = isBn ? 'ডাক্তারবন্ধু' : 'DaktarBondhu';

  const gpsBadge = document.getElementById('gps-badge');
  const gpsText = document.getElementById('gps-text');
  if (gpsBadge && gpsText) {
    if (state.user) {
      gpsBadge.classList.remove('hidden');
      gpsBadge.classList.add('flex');
      gpsText.textContent = isBn ? state.locationNameBn : state.locationNameEn;
    } else {
      gpsBadge.classList.add('hidden');
      gpsBadge.classList.remove('flex');
    }
  }

  const banner = document.getElementById('queue-banner');
  if (banner) {
    if (state.activeAppointment && state.user) {
      const doc = doctorsDB.find(d => d.id === state.activeAppointment.doctorId) || doctorsDB[0];
      const numEl = document.getElementById('banner-serial-num');
      const titleEl = document.getElementById('banner-title');
      const subEl = document.getElementById('banner-sub');
      const ctaEl = document.getElementById('banner-cta');
      if (numEl) numEl.textContent = `#${state.activeAppointment.serial}`;
      if (titleEl) titleEl.textContent = isBn ? 'লাইভ সিরিয়াল চালু আছে' : 'Live Queue Active';
      if (subEl) subEl.textContent = `${isBn ? doc.nameBn : doc.nameEn} • ${state.activeAppointment.slot}`;
      if (ctaEl) ctaEl.textContent = isBn ? 'দেখুন' : 'Track';
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }
}

function navigate(viewName, extra = {}) {
  stopAllSpeech();

  if (viewName === 'home') {
    state.viewHistory = [];
  } else if (state.view && state.view !== viewName && state.view !== 'auth') {
    if (state.viewHistory[state.viewHistory.length - 1] !== state.view) {
      state.viewHistory.push(state.view);
    }
  }

  Object.assign(state, extra);
  state.view = viewName;
  updateStaticChromes();
  renderCurrentView();
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
}

function goBack() {
  stopAllSpeech();

  if (state.view === 'medicine' && state.medicineTab !== 'schedule') {
    state.medicineTab = 'schedule';
    renderMedicineView();
    return;
  }

  if (state.viewHistory && state.viewHistory.length > 0) {
    let prevView = state.viewHistory.pop();
    while (prevView === state.view && state.viewHistory.length > 0) {
      prevView = state.viewHistory.pop();
    }
    if (prevView && prevView !== state.view) {
      state.view = prevView;
      updateStaticChromes();
      renderCurrentView();
      const main = document.getElementById('main-content');
      if (main) main.scrollTop = 0;
      return;
    }
  }

  const fallbackMap = {
    online_hub: 'home',
    emergency: 'online_hub',
    doctors: state.selectedMode === 'offline' ? 'home' : 'online_hub',
    doctor_detail: 'doctors',
    booking: 'doctor_detail',
    ai_chat: 'home',
    hospitals: 'home',
    health_tips: 'home',
    medicine: 'home'
  };
  const target = fallbackMap[state.view] || 'home';
  state.viewHistory = [];
  state.view = target;
  updateStaticChromes();
  renderCurrentView();
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
}

function renderTopNav(titleText) {
  return `
    <div class="sticky top-0 z-40 bg-white/95 backdrop-blur px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 shrink-0">
      <button type="button" onclick="goBack(); return false;" class="relative z-20 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 font-bold text-sm flex items-center gap-1.5 tap-card cursor-pointer">
        <i class="fa-solid fa-arrow-left pointer-events-none"></i>
        <span class="pointer-events-none">${t('back')}</span>
      </button>
      <h2 class="font-extrabold text-base text-slate-900 truncate flex-1 text-center pointer-events-none">${titleText}</h2>
      <button type="button" onclick="navigate('home'); return false;" aria-label="${t('home')}" class="relative z-20 w-10 h-10 rounded-xl bg-teal-50 hover:bg-teal-100 active:bg-teal-200 text-teal-700 flex items-center justify-center text-base tap-card cursor-pointer shrink-0">
        <i class="fa-solid fa-house pointer-events-none"></i>
      </button>
    </div>
  `;
}