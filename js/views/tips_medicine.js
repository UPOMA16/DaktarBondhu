// ==========================================
// HEALTH TIPS & MEDICINE REMINDER VIEWS
// ==========================================
let activeVideoId = null;

function getCartoonDoctorGender(variantIndex = 0) {
  return variantIndex % 2 === 0 ? 'female' : 'male';
}

function renderCartoonDoctorSvg(isTalking = false, variantIndex = 0) {
  const gender = getCartoonDoctorGender(variantIndex);
  const isFemale = gender === 'female';
  const uid = `doc_${variantIndex}_${isTalking ? 'on' : 'off'}`;
  const bgColors = [
    ['#0f766e', '#134e4a'],
    ['#1d4ed8', '#1e3a8a'],
    ['#be185d', '#831843'],
    ['#047857', '#064e3b'],
    ['#4338ca', '#312e81']
  ];
  const [c1, c2] = bgColors[variantIndex % bgColors.length];

  return `
    <svg viewBox="0 0 120 120" class="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg_${uid}" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </radialGradient>
        <radialGradient id="skin_${uid}" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fde0c8" />
          <stop offset="75%" stop-color="#f3be97" />
          <stop offset="100%" stop-color="#dfa077" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#bg_${uid})" />
      <path d="M22 118 C24 88, 40 80, 60 80 C80 80, 96 88, 98 118 Z" fill="#ffffff" />
      <path d="M46 80 L60 104 L74 80 L66 80 L60 92 L54 80 Z" fill="#0d9488" />
      <path d="M43 83 C43 97, 77 97, 77 83" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="77" cy="94" r="4.5" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5" />
      <rect x="52" y="67" width="16" height="15" rx="6" fill="#eab38c" />
      ${isFemale ? `
        <path d="M32 52 C30 24, 90 24, 88 52 C90 72, 82 82, 75 82 L45 82 C38 82, 30 72, 32 52 Z" fill="#1e293b" />
      ` : `
        <path d="M34 45 C34 23, 86 23, 86 45 C84 35, 36 35, 34 45 Z" fill="#1e293b" />
      `}
      <ellipse cx="60" cy="51" rx="22" ry="25" fill="url(#skin_${uid})" />
      ${isFemale ? `
        <path d="M38 46 C42 30, 64 28, 82 46 C77 32, 43 32, 38 46 Z" fill="#0f172a" />
      ` : `
        <path d="M38 43 C42 26, 78 26, 82 43 C74 33, 46 33, 38 43 Z" fill="#0f172a" />
      `}
      <circle cx="51" cy="49" r="3" fill="#0f172a" />
      <circle cx="69" cy="49" r="3" fill="#0f172a" />
      <circle cx="52" cy="48" r="1" fill="#ffffff" />
      <circle cx="70" cy="48" r="1" fill="#ffffff" />
      <ellipse cx="45" cy="56" rx="4" ry="2.2" fill="#f43f5e" opacity="0.28" />
      <ellipse cx="75" cy="56" rx="4" ry="2.2" fill="#f43f5e" opacity="0.28" />
      <ellipse cx="60" cy="63" rx="5.5" ry="${isTalking ? '3.5' : '1.6'}" fill="#be123c" class="${isTalking ? 'doctor-mouth-talking' : ''}" />
    </svg>
  `;
}

function renderHealthTipsView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const categories = Object.keys(healthTipsDB);
  const currentCat = healthTipsDB[state.selectedTipCategory] || healthTipsDB.dengue;

  main.innerHTML = `
    ${renderTopNav(t('tipsTitle'))}
    <div class="p-4 space-y-4 pb-8">
      <p class="text-xs font-bold text-slate-600">${t('tipsSub')}</p>

      <div class="flex gap-2 overflow-x-auto pb-1">
        ${categories.map(key => {
          const cat = healthTipsDB[key];
          const active = state.selectedTipCategory === key;
          return `
            <button onclick="selectTipCategory('${key}')"
              class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 transition-all ${active ? 'bg-amber-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200'}">
              <i class="fa-solid ${cat.icon}"></i>
              <span>${(isBn ? cat.titleBn : cat.titleEn).split(' ')[0]}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="rounded-2xl p-3.5 border ${currentCat.color} flex items-center gap-2.5">
        <i class="fa-solid ${currentCat.icon} text-xl"></i>
        <h3 class="font-extrabold text-sm">${isBn ? currentCat.titleBn : currentCat.titleEn}</h3>
      </div>

      <div class="space-y-4">
        ${currentCat.videos.map((v, idx) => {
          const isPlaying = activeVideoId === v.id;
          const gender = getCartoonDoctorGender(idx);
          const script = isBn ? v.scriptBn : v.scriptEn;
          const points = isBn ? v.pointsBn : v.pointsEn;

          return `
            <div class="bg-white rounded-3xl p-4 shadow-md border border-slate-100 space-y-3.5">
              <div class="flex items-center gap-3.5">
                <div class="cartoon-round-frame">
                  ${renderCartoonDoctorSvg(isPlaying, idx)}
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="font-extrabold text-base text-slate-900 leading-snug">${isBn ? v.titleBn : v.titleEn}</h4>
                  <div class="flex items-center gap-3 mt-1.5 text-xs text-slate-500 font-bold">
                    <span><i class="fa-regular fa-clock mr-1"></i>${v.duration}</span>
                    <span><i class="fa-regular fa-eye mr-1"></i>${v.views}</span>
                  </div>
                </div>
              </div>

              <div class="bg-slate-50 rounded-2xl p-3.5 text-sm text-slate-700 leading-relaxed border border-slate-200/80">
                “${script}”
              </div>

              <div class="space-y-1">
                <p class="text-xs font-extrabold text-teal-800">${t('keyTakeaways')}</p>
                ${points.map(pt => `
                  <p class="text-xs text-slate-600 flex items-start gap-1.5">
                    <i class="fa-solid fa-circle-check text-emerald-500 mt-0.5"></i>
                    <span>${pt}</span>
                  </p>
                `).join('')}
              </div>

              <button type="button" onclick="toggleCartoonDoctorGuide('${v.id}', '${gender}')"
                class="w-full py-3.5 rounded-2xl ${isPlaying ? 'bg-rose-600 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'} font-extrabold text-sm shadow-md flex items-center justify-center gap-2 tap-card">
                <i class="fa-solid ${isPlaying ? 'fa-pause' : 'fa-volume-high'}"></i>
                <span>${isPlaying ? t('pauseVideo') : t('watchVideo')}</span>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function selectTipCategory(catKey) {
  stopAllSpeech();
  state.selectedTipCategory = catKey;
  renderHealthTipsView();
}

function toggleCartoonDoctorGuide(videoId, gender = 'female') {
  if (activeVideoId === videoId) {
    stopAllSpeech();
    renderHealthTipsView();
    return;
  }

  const cat = healthTipsDB[state.selectedTipCategory] || healthTipsDB.dengue;
  const vid = cat.videos.find(v => v.id === videoId);
  if (!vid) return;

  activeVideoId = videoId;
  renderHealthTipsView();
  const script = state.lang === 'bn' ? vid.scriptBn : vid.scriptEn;
  speakText(script, state.lang, gender);
}

function formatAlarmClockString() {
  const hh = String(state.alarmHour).padStart(2, '0');
  const mm = String(state.alarmMinute).padStart(2, '0');
  return `${hh}:${mm} ${state.alarmPeriod}`;
}

function getMedicineReminderText(medOrName) {
  const isBn = state.lang === 'bn';
  let medName = '';
  if (medOrName && typeof medOrName === 'object') {
    medName = isBn
      ? (medOrName.nameBn || medOrName.nameEn || 'নাপা')
      : (medOrName.nameEn || medOrName.nameBn || 'Napa');
  } else {
    medName = String(medOrName || '').trim() || (isBn ? 'নাপা' : 'Napa');
  }
  return isBn
    ? `আপনার ${medName} ওষুধ খাওয়ার সময় হয়ে গিয়েছে।`
    : `Time to take your ${medName} medicine.`;
}

function renderMedicineView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const tab = state.medicineTab === 'add' ? 'add' : 'schedule';

  main.innerHTML = `
    ${renderTopNav(t('medTitle'))}
    <div class="p-4 space-y-4 pb-8">
      <div class="grid grid-cols-2 gap-1.5 bg-slate-200/80 p-1 rounded-2xl">
        <button onclick="state.medicineTab='schedule'; renderMedicineView();"
          class="py-2.5 px-2 rounded-xl text-xs font-extrabold ${tab === 'schedule' ? 'bg-white text-teal-700 shadow' : 'text-slate-600'}">
          ${t('tabSchedule')}
        </button>
        <button onclick="state.medicineTab='add'; renderMedicineView();"
          class="py-2.5 px-2 rounded-xl text-xs font-extrabold ${tab === 'add' ? 'bg-white text-teal-700 shadow' : 'text-slate-600'}">
          ${t('tabAdd')}
        </button>
      </div>

      ${tab === 'schedule' ? `
        <div class="space-y-3">
          ${state.medicines.map(med => {
            const displayName = isBn ? med.fullLabelBn : med.fullLabelEn;
            const reminderSentence = getMedicineReminderText(med);
            return `
              <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-extrabold">
                      <i class="fa-regular fa-clock mr-1"></i>${med.time} • ${med.days} ${isBn ? 'দিন' : 'days'}
                    </span>
                    <h3 class="font-extrabold text-base text-slate-900 mt-1">${displayName}</h3>
                    <p class="text-xs text-slate-600 mt-0.5">${reminderSentence}</p>
                  </div>
                  <button onclick="triggerSpecificMedicineReminder(${med.id})"
                    class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-base shrink-0 tap-card" title="Play Voice">
                    <i class="fa-solid fa-bell"></i>
                  </button>
                </div>
                <button onclick="toggleMedicineTaken(${med.id})"
                  class="w-full py-2.5 rounded-2xl font-extrabold text-xs ${med.taken ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-600 text-white'} tap-card">
                  ${med.taken ? t('takenDone') : t('markTaken')}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      ${tab === 'add' ? `
        <form onsubmit="saveNewMedicine(event)" class="bg-white rounded-3xl p-5 shadow-md border border-slate-100 space-y-4">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1">${t('medNameLabel')}</label>
            <input id="new-med-name" type="text" required placeholder="${t('medNamePlaceholder')}"
              class="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-teal-500 focus:outline-none text-base font-medium" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-bold text-slate-700">${t('medTimeLabel')}</label>
            <div class="alarm-dial-face rounded-3xl p-4 border border-teal-100 flex flex-col items-center space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl font-extrabold text-teal-800 bg-white px-4 py-1.5 rounded-2xl shadow-sm border border-teal-100">
                  ${formatAlarmClockString()}
                </span>
                <div class="flex bg-slate-200 p-1 rounded-xl">
                  <button type="button" onclick="state.alarmPeriod='AM'; renderMedicineView();"
                    class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${state.alarmPeriod === 'AM' ? 'bg-teal-600 text-white' : 'text-slate-700'}">AM</button>
                  <button type="button" onclick="state.alarmPeriod='PM'; renderMedicineView();"
                    class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${state.alarmPeriod === 'PM' ? 'bg-teal-600 text-white' : 'text-slate-700'}">PM</button>
                </div>
              </div>

              <div class="relative w-48 h-48 rounded-full bg-white border-4 border-teal-500/30 shadow-inner flex items-center justify-center">
                <div class="w-3 h-3 rounded-full bg-teal-600 z-10"></div>
                ${[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((hr, idx) => {
                  const angle = (idx * 30 - 90) * (Math.PI / 180);
                  const radius = 74;
                  const x = Math.round(96 + radius * Math.cos(angle));
                  const y = Math.round(96 + radius * Math.sin(angle));
                  const active = state.alarmHour === hr;
                  return `
                    <button type="button" onclick="state.alarmHour=${hr}; renderMedicineView();"
                      style="left: ${x}px; top: ${y}px;"
                      class="-translate-x-1/2 -translate-y-1/2 absolute w-8 h-8 rounded-full text-xs font-extrabold flex items-center justify-center transition-all ${active ? 'bg-teal-600 text-white shadow-md scale-110' : 'text-slate-700 hover:bg-teal-50'}">
                      ${hr}
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="flex gap-2">
                ${[0, 15, 30, 45].map(m => `
                  <button type="button" onclick="state.alarmMinute=${m}; renderMedicineView();"
                    class="px-3 py-1 rounded-xl text-xs font-extrabold border ${state.alarmMinute === m ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-700 border-slate-200'}">
                    :${String(m).padStart(2, '0')}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1">${t('medDaysLabel')}</label>
            <input id="new-med-days" type="number" min="1" max="90" value="7"
              class="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-teal-500 focus:outline-none text-base font-medium" />
          </div>

          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">${t('alertTypeLabel')}</label>
            <div class="space-y-2">
              <label class="flex items-center gap-2.5 p-3 rounded-2xl border border-slate-200 cursor-pointer">
                <input type="radio" name="alertType" value="voice" checked class="accent-teal-600" />
                <span class="text-xs font-bold text-slate-800">${t('alertVoice')}</span>
              </label>
              <label class="flex items-center gap-2.5 p-3 rounded-2xl border border-slate-200 cursor-pointer">
                <input type="radio" name="alertType" value="standard" class="accent-teal-600" />
                <span class="text-xs font-bold text-slate-800">${t('alertStandard')}</span>
              </label>
            </div>
          </div>

          <button type="submit" class="w-full py-4 rounded-2xl bg-teal-600 text-white font-extrabold text-base shadow-lg tap-card">
            ${t('saveMedBtn')}
          </button>
        </form>
      ` : ''}
    </div>
  `;
}

function toggleMedicineTaken(id) {
  const med = state.medicines.find(m => m.id === id);
  if (med) {
    med.taken = !med.taken;
    renderMedicineView();
  }
}

function triggerSpecificMedicineReminder(id) {
  const med = state.medicines.find(m => m.id === id) || state.medicines[0];
  const sentence = getMedicineReminderText(med);
  showToast(sentence, 'fa-bell', 5000);
  speakText(sentence, state.lang, 'female');
}

function saveNewMedicine(e) {
  e.preventDefault();
  const rawName = document.getElementById('new-med-name')?.value.trim();
  const days = parseInt(document.getElementById('new-med-days')?.value || '7', 10);
  const alertType = document.querySelector('input[name="alertType"]:checked')?.value || 'voice';
  if (!rawName) return;

  const timeStr = formatAlarmClockString();
  const newMed = {
    id: Date.now(),
    nameBn: rawName,
    nameEn: rawName,
    fullLabelBn: rawName,
    fullLabelEn: rawName,
    time: timeStr,
    days,
    alertType,
    taken: false
  };
  state.medicines.unshift(newMed);

  state.medicineTab = 'schedule';
  renderMedicineView();
  const confirmSentence = getMedicineReminderText(rawName);
  showToast(confirmSentence, 'fa-bell', 4500);
  if (alertType === 'voice') {
    speakText(confirmSentence, state.lang, 'female');
  }
}