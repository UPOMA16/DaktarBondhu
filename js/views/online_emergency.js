// ==========================================
// ONLINE HUB & LIVE EMERGENCY TRIAGE
// ==========================================
let emergencyCallTimer = null;

function renderOnlineHubView() {
  const main = document.getElementById('main-content');
  main.innerHTML = `
    ${renderTopNav(t('onlineHubTitle'))}
    <div class="p-4 space-y-4">
      <p class="text-sm text-slate-600 font-medium">${t('onlineHubSub')}</p>

      <div class="bg-gradient-to-br from-rose-600 to-red-600 text-white rounded-3xl p-5 shadow-xl space-y-3">
        <div class="flex items-center gap-3">
          <div class="relative w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl pulse-ring text-white">
            <i class="fa-solid fa-phone-volume"></i>
          </div>
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">24/7 Live</span>
            <h3 class="text-xl font-extrabold mt-1">${t('emergencyCardTitle')}</h3>
          </div>
        </div>
        <p class="text-sm text-rose-50 leading-relaxed">${t('emergencyCardDesc')}</p>
        <button onclick="startDirectEmergencyCall()"
          class="w-full py-3.5 rounded-2xl bg-white text-rose-700 font-extrabold text-base shadow-md flex items-center justify-center gap-2 tap-card">
          <i class="fa-solid fa-headset"></i>
          <span>${t('emergencyBtn')}</span>
        </button>
      </div>

      <div class="bg-white rounded-3xl p-5 shadow-md border border-slate-100 space-y-3">
        <div class="flex items-center gap-3">
          <div class="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-2xl">
            <i class="fa-solid fa-user-doctor"></i>
          </div>
          <div>
            <h3 class="text-xl font-extrabold text-slate-900">${t('consultCardTitle')}</h3>
            <p class="text-xs text-teal-700 font-bold">${t('priorityBanner')}</p>
          </div>
        </div>
        <p class="text-sm text-slate-600 leading-relaxed">${t('consultCardDesc')}</p>
        <button onclick="navigate('doctors', { selectedMode: 'online', selectedSpecialty: 'all' })"
          class="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-base shadow-lg shadow-teal-600/20 flex items-center justify-center gap-2 tap-card">
          <i class="fa-solid fa-stethoscope"></i>
          <span>${t('consultBtn')}</span>
        </button>
      </div>
    </div>
  `;
}

function startDirectEmergencyCall() {
  state.emSeconds = 0;
  state.emMuted = false;
  state.emVideoOn = true;
  state.emergencySuggestedDocId = 'doc1';
  navigate('emergency');

  if (emergencyCallTimer) clearInterval(emergencyCallTimer);
  emergencyCallTimer = setInterval(() => {
    if (state.view !== 'emergency') {
      clearInterval(emergencyCallTimer);
      emergencyCallTimer = null;
      return;
    }
    state.emSeconds += 1;
    const timerEl = document.getElementById('em-call-timer');
    if (timerEl) {
      const mins = String(Math.floor(state.emSeconds / 60)).padStart(2, '0');
      const secs = String(state.emSeconds % 60).padStart(2, '0');
      timerEl.textContent = `${mins}:${secs}`;
    }
  }, 1000);

  const greetingSpeech = state.lang === 'bn'
    ? 'আসসালামু আলাইকুম, আমি ডাক্তারবন্ধু জরুরি বিভাগ থেকে ডাক্তার তানভীর বলছি। আমি সরাসরি আপনার সাথে যুক্ত আছি, আপনার সমস্যাটি বলুন।'
    : 'Assalamu Alaikum, I am Dr. Tanvir from DaktarBondhu Emergency. You are connected directly with me, please tell me your problem.';
  speakText(greetingSpeech, state.lang, 'male');
}

function endDirectEmergencyCall() {
  if (emergencyCallTimer) {
    clearInterval(emergencyCallTimer);
    emergencyCallTimer = null;
  }
  stopAllSpeech();
  showToast(state.lang === 'bn' ? 'জরুরি কল সম্পন্ন হয়েছে।' : 'Emergency call ended.');
  navigate('online_hub');
}

function renderEmergencyView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const suggestedDoc = doctorsDB.find(d => d.id === (state.emergencySuggestedDocId || 'doc1')) || doctorsDB[0];
  const mins = String(Math.floor(state.emSeconds / 60)).padStart(2, '0');
  const secs = String(state.emSeconds % 60).padStart(2, '0');

  main.innerHTML = `
    ${renderTopNav(t('emCallTitle'))}
    <div class="p-4 space-y-4 pb-8">
      <div class="bg-gradient-to-b from-slate-900 via-slate-900 to-rose-950 text-white rounded-3xl p-5 shadow-2xl border border-rose-500/30 space-y-5 text-center">
        <div class="flex items-center justify-between text-xs">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            ${t('emStatus')}
          </span>
          <span id="em-call-timer" class="px-3 py-1 rounded-full bg-white/10 font-mono font-extrabold text-rose-200">${mins}:${secs}</span>
        </div>

        <div class="py-2 flex flex-col items-center">
          <div class="relative w-28 h-28 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 border-4 border-emerald-300/60 flex items-center justify-center text-5xl text-white pulse-ring shadow-xl">
            <i class="fa-solid fa-user-doctor"></i>
          </div>
          <h3 class="font-extrabold text-xl mt-4">${t('emDoctorName')}</h3>
          <p class="text-xs text-emerald-300 font-semibold mt-0.5">${t('emDoctorDegree')}</p>
          <p class="text-[11px] text-slate-300 mt-1">
            <i class="fa-solid fa-hospital text-rose-400 mr-1"></i>
            ${isBn ? 'সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল' : 'Sylhet MAG Osmani Medical College Hospital'}
          </p>
        </div>

        <div class="bg-white/10 backdrop-blur rounded-2xl p-3.5 text-xs leading-relaxed text-slate-100 border border-white/10">
          ${t('emSpeech')}
        </div>

        <div class="grid grid-cols-3 gap-3 pt-1">
          <button type="button" onclick="state.emMuted=!state.emMuted; renderEmergencyView();"
            class="py-3 rounded-2xl ${state.emMuted ? 'bg-amber-500 text-slate-950' : 'bg-white/15 text-white'} font-extrabold text-xs flex flex-col items-center gap-1.5 tap-card">
            <i class="fa-solid ${state.emMuted ? 'fa-microphone-slash' : 'fa-microphone'} text-base"></i>
            <span>${state.emMuted ? t('emUnmuteBtn') : t('emMuteBtn')}</span>
          </button>

          <button type="button" onclick="state.emVideoOn=!state.emVideoOn; renderEmergencyView();"
            class="py-3 rounded-2xl ${state.emVideoOn ? 'bg-teal-500 text-slate-950' : 'bg-white/15 text-white'} font-extrabold text-xs flex flex-col items-center gap-1.5 tap-card">
            <i class="fa-solid ${state.emVideoOn ? 'fa-video' : 'fa-video-slash'} text-base"></i>
            <span>${t('emVideoBtn')}</span>
          </button>

          <button type="button" onclick="endDirectEmergencyCall()"
            class="py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs flex flex-col items-center gap-1.5 shadow-lg tap-card">
            <i class="fa-solid fa-phone-slash text-base"></i>
            <span>${t('emEndCallBtn')}</span>
          </button>
        </div>
      </div>

      <div class="bg-white border-2 border-emerald-200 rounded-3xl p-4 space-y-3 shadow-md">
        <p class="text-xs font-extrabold text-emerald-800">
          <i class="fa-solid fa-share-nodes mr-1"></i> ${t('emNeedSpecialistLabel')}
        </p>
        <div class="flex gap-1.5 overflow-x-auto pb-1">
          ${doctorsDB.map(d => `
            <button type="button" onclick="state.emergencySuggestedDocId='${d.id}'; renderEmergencyView();"
              class="px-3 py-1.5 rounded-xl text-[11px] font-extrabold whitespace-nowrap ${suggestedDoc.id === d.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">
              ${isBn ? d.specBn.split(' ')[0] : d.specEn.split(' ')[0]}
            </button>
          `).join('')}
        </div>
        <div class="bg-emerald-50/70 rounded-2xl p-3.5 border border-emerald-100">
          <h4 class="font-extrabold text-base text-slate-900">${isBn ? suggestedDoc.nameBn : suggestedDoc.nameEn}</h4>
          <p class="text-xs font-bold text-teal-700">${isBn ? suggestedDoc.specBn : suggestedDoc.specEn}</p>
          <p class="text-xs text-slate-600 mt-1">
            <i class="fa-solid fa-hospital text-teal-600 mr-1"></i>
            ${isBn ? suggestedDoc.hospitalBn : suggestedDoc.hospitalEn}
          </p>
          <div class="flex items-center gap-2 mt-2 text-xs font-bold">
            <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              ${suggestedDoc.fee === 0 ? t('freeBadge') : `৳${suggestedDoc.fee}`}
            </span>
            <span class="text-amber-600"><i class="fa-solid fa-star"></i> ${getDoctorRating(suggestedDoc)}</span>
          </div>
        </div>
        <button type="button" onclick="navigate('doctor_detail', { selectedDoctorId: '${suggestedDoc.id}', selectedMode: 'online' })"
          class="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg tap-card">
          ${t('emViewProfileBtn')}
        </button>
      </div>
    </div>
  `;
}