// ==========================================
// AI CHATBOX & NEARBY HOSPITALS VIEWS
// ==========================================
let activeSpeechRec = null;

function formatAiMessageHtml(text) {
  const escaped = String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\s*[-*]\s+/gm, '• ');
}

function renderAiChatView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  if (!state.chatHistory.length) {
    state.chatHistory.push({ role: 'ai', text: t('aiGreeting') });
  }

  const quickPrompts = [
    t('aiQuick1'),
    t('aiQuick2'),
    t('aiQuick3'),
    t('aiQuick4'),
    t('aiQuick5'),
    t('aiQuick6')
  ];

  main.innerHTML = `
    <div class="flex flex-col h-full">
      ${renderTopNav(t('aiTitle'))}
      <div id="ai-chat-feed" class="flex-1 overflow-y-auto p-4 space-y-3">
        <div class="bg-indigo-50 border border-indigo-100 rounded-3xl p-3.5 flex items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl animate-float shrink-0">
            <i class="fa-solid fa-user-doctor"></i>
          </div>
          <p class="text-xs font-bold text-indigo-950 leading-relaxed">
            ${isBn ? 'হ্যালো! আমি আপনার ডাক্তারবন্ধু এআই। যেকোনো রোগ, লক্ষণ বা ওষুধ নিয়ে লিখুন বা মুখে বলুন।' : 'Hello! I am your DaktarBondhu AI. Ask about any disease, symptom, or medicine by typing or voice.'}
          </p>
        </div>

        ${state.chatHistory.map((m, idx) => `
          <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
            <div class="max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-line ${m.role === 'user' ? 'bg-teal-600 text-white font-semibold' : 'bg-white text-slate-800 border border-slate-100'}">
              <div>${formatAiMessageHtml(m.text)}</div>
              ${m.role === 'ai' ? `
                <button type="button" onclick="speakAiMessageByIndex(${idx})"
                  class="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 text-[11px] font-extrabold tap-card">
                  <i class="fa-solid fa-volume-high"></i>
                  <span>${isBn ? 'শুনুন' : 'Listen'}</span>
                </button>
              ` : ''}
            </div>
          </div>
        `).join('')}

        ${state.isAiThinking ? `
          <div class="flex justify-start">
            <div class="rounded-2xl px-4 py-3 text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center gap-2">
              <i class="fa-solid fa-circle-notch fa-spin"></i>
              <span>${t('aiThinking')}</span>
            </div>
          </div>
        ` : ''}

        <div class="pt-1 space-y-1.5">
          <button type="button" onclick="state.showAiSuggestions = !state.showAiSuggestions; renderAiChatView();"
            class="w-full flex items-center justify-between text-[11px] font-extrabold text-slate-600 bg-slate-100 px-3 py-2 rounded-xl">
            <span>${isBn ? 'প্রস্তাবিত স্বাস্থ্য প্রশ্নসমূহ' : 'Suggested Health Questions'}</span>
            <i class="fa-solid ${state.showAiSuggestions ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
          </button>
          ${state.showAiSuggestions ? quickPrompts.map(q => `
            <button type="button" onclick="sendAiPrompt('${q.replace(/'/g, "\\'")}')"
              class="block w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-teal-700 hover:bg-teal-50 tap-card">
              <i class="fa-solid fa-sparkles mr-1"></i> ${q}
            </button>
          `).join('') : ''}
        </div>
      </div>

      <form onsubmit="handleAiFormSubmit(event)" class="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
        <button type="button" onclick="toggleAiVoiceInput()"
          class="w-11 h-11 rounded-2xl ${state.isRecordingVoice ? 'bg-rose-600 text-white animate-pulse' : 'bg-indigo-100 text-indigo-700'} flex items-center justify-center text-lg shrink-0 tap-card">
          <i class="fa-solid fa-microphone"></i>
        </button>
        <input id="ai-chat-input" type="text" placeholder="${t('aiInputPlaceholder')}"
          class="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-100 focus:bg-white border border-slate-200 focus:border-teal-500 focus:outline-none text-sm" />
        <button type="submit" class="w-11 h-11 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-base shrink-0 tap-card">
          <i class="fa-solid fa-paper-plane"></i>
        </button>
      </form>
    </div>
  `;
  const feed = document.getElementById('ai-chat-feed');
  if (feed) feed.scrollTop = feed.scrollHeight;
}

function speakAiMessageByIndex(idx) {
  const item = state.chatHistory[idx];
  if (item && item.text) {
    speakText(item.text, state.lang, 'female');
  }
}

function handleAiFormSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  sendAiPrompt(text);
}

async function sendAiPrompt(text) {
  if (state.isAiThinking) return;
  const isBn = state.lang === 'bn';
  state.showAiSuggestions = false;
  state.chatHistory.push({ role: 'user', text });
  state.isAiThinking = true;
  renderAiChatView();

  // Static Round 1 frontend UI simulation (live AI/backend starts Dec 11)
  await new Promise(resolve => setTimeout(resolve, 350));
  const reply = getComprehensiveFallbackMedicalReply(text, isBn);

  state.isAiThinking = false;
  state.chatHistory.push({ role: 'ai', text: reply });
  renderAiChatView();
  speakText(reply, state.lang, 'female');
}

function toggleAiVoiceInput() {
  const isBn = state.lang === 'bn';
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (state.isRecordingVoice) {
    state.isRecordingVoice = false;
    if (activeSpeechRec) {
      try { activeSpeechRec.stop(); } catch (e) {}
    }
    renderAiChatView();
    return;
  }

  if (SpeechRecognition) {
    try {
      const rec = new SpeechRecognition();
      activeSpeechRec = rec;
      rec.lang = isBn ? 'bn-BD' : 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      state.isRecordingVoice = true;
      renderAiChatView();
      showToast(t('aiListening'), 'fa-microphone');

      rec.onresult = (event) => {
        state.isRecordingVoice = false;
        const spoken = event.results?.[0]?.[0]?.transcript?.trim();
        if (spoken) {
          sendAiPrompt(spoken);
        } else {
          renderAiChatView();
        }
      };

      rec.onerror = () => {
        state.isRecordingVoice = false;
        renderAiChatView();
        showToast(
          isBn ? 'ভয়েস শোনা যায়নি, নিচে লিখে প্রশ্ন করুন।' : 'Could not hear voice, please type your question below.',
          'fa-circle-exclamation'
        );
      };

      rec.onend = () => {
        if (state.isRecordingVoice) {
          state.isRecordingVoice = false;
          renderAiChatView();
        }
      };

      rec.start();
      return;
    } catch (e) {}
  }

  state.isRecordingVoice = true;
  renderAiChatView();
  showToast(t('aiListening'), 'fa-microphone');
  setTimeout(() => {
    state.isRecordingVoice = false;
    sendAiPrompt(isBn ? 'আমার জ্বর উঠেছে, এখন কী ওষুধ খেতে পারি?' : 'I have a fever, what medicine can I take?');
  }, 1500);
}

function renderHospitalsView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const sortedHospitals = [...hospitalsDB].sort((a, b) => a.distanceKm - b.distanceKm);
  const selectedHosp = sortedHospitals.find(h => h.id === state.selectedHospitalId) || sortedHospitals[0];
  const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedHosp.lat},${selectedHosp.lng}`;

  main.innerHTML = `
    ${renderTopNav(t('hospTitle'))}
    <div class="p-4 space-y-4 pb-8">
      <p class="text-xs font-bold text-teal-700">${t('hospSub')}</p>

      <div class="rounded-3xl overflow-hidden border-2 border-slate-200 shadow-lg bg-[#e5e3df]">
        <div class="relative h-64 w-full overflow-hidden">
          <svg viewBox="0 0 400 260" class="absolute inset-0 w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="260" fill="#f1f3f4" />
            <path d="M0 215 Q130 195 250 225 T400 210 L400 260 L0 260 Z" fill="#aadaff" />
            <rect x="25" y="24" width="85" height="52" rx="12" fill="#ceead6" />
            <rect x="275" y="135" width="95" height="55" rx="14" fill="#ceead6" />
            <path d="M0 75 L400 75 M0 175 L400 175 M95 0 L95 260 M310 0 L310 260" stroke="#ffffff" stroke-width="7" fill="none" />
            <path d="M0 75 L400 75 M0 175 L400 175 M95 0 L95 260 M310 0 L310 260" stroke="#dadce0" stroke-width="1" fill="none" />
            <path d="M-10 135 Q160 125 220 130 T410 110" stroke="#fbbc04" stroke-width="11" fill="none" />
            <path d="M-10 135 Q160 125 220 130 T410 110" stroke="#fff2b2" stroke-width="7" fill="none" />
            <path d="M195 -10 L205 270" stroke="#fbbc04" stroke-width="10" fill="none" />
            <path d="M195 -10 L205 270" stroke="#fff2b2" stroke-width="6" fill="none" />
            <path d="M200 130 L200 ${Math.round(selectedHosp.mapY * 2.6)} L${Math.round(selectedHosp.mapX * 4)} ${Math.round(selectedHosp.mapY * 2.6)}"
              stroke="#1a73e8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <path d="M200 130 L200 ${Math.round(selectedHosp.mapY * 2.6)} L${Math.round(selectedHosp.mapX * 4)} ${Math.round(selectedHosp.mapY * 2.6)}"
              stroke="#8ab4f8" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round" fill="none" />
          </svg>

          <span class="absolute left-3 top-2 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-slate-600 shadow-sm">
            ${isBn ? 'সিলেট সদর • জিপিএস লাইভ' : 'Sylhet Sadar • Live GPS'}
          </span>
          <span class="absolute right-3 top-2 px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-extrabold shadow">
            <i class="fa-solid fa-diamond-turn-right mr-1"></i>${selectedHosp.etaMin} ${isBn ? 'মিনিট' : 'min'} (${selectedHosp.distanceKm} km)
          </span>

          <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
            <span class="w-7 h-7 rounded-full bg-blue-500/25 animate-ping absolute"></span>
            <span class="w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-md relative"></span>
            <span class="mt-1 px-2 py-0.5 rounded-full bg-slate-900/90 text-white text-[10px] font-extrabold shadow">${isBn ? 'আপনার অবস্থান' : 'Your Location'}</span>
          </div>

          ${sortedHospitals.map(h => {
            const isSelected = h.id === selectedHosp.id;
            return `
              <button type="button" onclick="selectHospitalOnMap('${h.id}')"
                style="left: ${h.mapX}%; top: ${h.mapY}%;"
                class="-translate-x-1/2 -translate-y-full absolute flex flex-col items-center z-20 transition-transform ${isSelected ? 'scale-110' : 'opacity-90 hover:scale-105'}">
                <div class="px-2 py-0.5 rounded-full ${isSelected ? 'bg-blue-600 text-white' : 'bg-white text-slate-900'} text-[10px] font-extrabold shadow border border-slate-200 whitespace-nowrap mb-0.5">
                  ${h.distanceKm} km
                </div>
                <div class="w-8 h-8 rounded-full ${isSelected ? 'bg-red-600 ring-4 ring-red-400/40' : 'bg-rose-500'} text-white flex items-center justify-center text-xs shadow-lg border-2 border-white">
                  <i class="fa-solid fa-hospital"></i>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="bg-white p-3.5 border-t border-slate-200 space-y-2">
          <div class="flex items-start gap-2.5">
            <div class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm shrink-0 mt-0.5">
              <i class="fa-solid fa-route"></i>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-extrabold text-slate-900 truncate">${isBn ? selectedHosp.nameBn : selectedHosp.nameEn}</p>
              <p class="text-[11px] text-slate-600 leading-snug mt-0.5">${isBn ? selectedHosp.routeStepsBn : selectedHosp.routeStepsEn}</p>
            </div>
          </div>
          <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer"
            class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm tap-card">
            <i class="fa-solid fa-location-arrow"></i>
            <span>${t('openGoogleMaps')}</span>
          </a>
        </div>
      </div>

      <div class="space-y-3">
        ${sortedHospitals.map(h => {
          const isSelected = h.id === selectedHosp.id;
          return `
            <div class="bg-white rounded-3xl p-4 shadow-sm border-2 ${isSelected ? 'border-blue-500' : 'border-slate-100'} space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold mb-1">${isBn ? h.badgeBn : h.badgeEn}</span>
                  <h3 class="font-extrabold text-base text-slate-900">${isBn ? h.nameBn : h.nameEn}</h3>
                  <p class="text-xs text-slate-600 mt-0.5"><i class="fa-solid fa-location-dot text-rose-500 mr-1"></i>${isBn ? h.areaBn : h.areaEn}</p>
                </div>
                <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-700 text-xs font-extrabold shrink-0">${h.distanceKm} km</span>
              </div>
              <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs font-bold">
                <span class="text-emerald-600"><i class="fa-solid fa-clock mr-1"></i>${h.etaMin} ${isBn ? 'মিনিট' : 'min'}</span>
                <div class="flex items-center gap-2">
                  <button type="button" onclick="selectHospitalOnMap('${h.id}')"
                    class="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 font-extrabold tap-card">
                    <i class="fa-solid fa-diamond-turn-right mr-1"></i>${t('showDirections')}
                  </button>
                  <button type="button" onclick="showToast('${isBn ? 'কল সংযুক্ত হচ্ছে:' : 'Calling'} ${h.phone}', 'fa-phone')"
                    class="px-3 py-1.5 rounded-xl bg-teal-600 text-white font-extrabold tap-card">
                    <i class="fa-solid fa-phone mr-1"></i>${t('callNow')}
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function selectHospitalOnMap(hospId) {
  state.selectedHospitalId = hospId;
  renderHospitalsView();
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
}