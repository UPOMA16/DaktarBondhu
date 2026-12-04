// ==========================================
// AUTH, LOCATION & 6-BOX HOME DASHBOARD
// ==========================================
function renderDaktarBondhuLogoSvg(sizeClasses = 'w-20 h-16') {
  return `
    <svg viewBox="0 0 140 105" class="${sizeClasses} block" xmlns="http://www.w3.org/2000/svg" aria-label="DaktarBondhu Logo">
      <!-- Letter D (Navy Blue) -->
      <path d="M22 14 H50 C74 14 86 29 86 52.5 C86 76 74 91 50 91 H22 V59 H34 V79 H49 C65 79 73 69 73 52.5 C73 36 65 26 49 26 H34 V44 H22 Z" fill="#234772" />
      <!-- Letter B (Navy Blue) -->
      <path d="M84 14 H111 C124 14 132 21 132 32 C132 40 127 46 120 49 C129 52 135 60 135 70 C135 83 125 91 110 91 H84 V60 H96 V79 H109 C117 79 122 75 122 68 C122 61 117 57 109 57 H94 V46 H108 C115 46 119 42 119 36 C119 30 115 26 108 26 H96 V41 H84 Z" fill="#234772" />
      <!-- Medical Cross inside D (Coral Red) -->
      <path d="M44 29 H51 V35 H57 V42 H51 V48 H44 V42 H38 V35 H44 Z" fill="#df5b5b" />
      <!-- ECG Heartbeat Pulse Line across D into B (Coral Red with white halo) -->
      <path d="M8 53 H33 L41 39 L49 67 L58 34 L67 74 L75 47 L81 53 H96" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M8 53 H33 L41 39 L49 67 L58 34 L67 74 L75 47 L81 53 H96" fill="none" stroke="#df5b5b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function switchLanguage(lang) {
  state.lang = lang;
  updateStaticChromes();
  renderCurrentView();
}

function renderAuthView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const isSignUp = state.authMode === 'signup';

  main.innerHTML = `
    <div class="min-h-full bg-gradient-to-b from-slate-900 via-blue-950 to-indigo-950 p-6 flex flex-col justify-between text-white">
      <!-- Side-by-Side Bold Language Toggle -->
      <div class="grid grid-cols-2 gap-2 bg-white/10 backdrop-blur p-1.5 rounded-2xl border border-white/15">
        <button type="button" onclick="switchLanguage('en')"
          class="py-2.5 rounded-xl text-sm transition-all cursor-pointer ${!isBn ? 'bg-white text-slate-900 font-extrabold shadow-md' : 'text-white/80 font-medium hover:text-white'}">
          English
        </button>
        <button type="button" onclick="switchLanguage('bn')"
          class="py-2.5 rounded-xl text-sm transition-all cursor-pointer ${isBn ? 'bg-white text-slate-900 font-extrabold shadow-md' : 'text-white/80 font-medium hover:text-white'}">
          বাংলা
        </button>
      </div>

      <!-- Custom DB Monogram Brand Logo -->
      <div class="text-center my-4 space-y-1.5">
        <div class="w-24 h-20 rounded-3xl bg-white flex items-center justify-center mx-auto shadow-xl p-2">
          ${renderDaktarBondhuLogoSvg('w-full h-full')}
        </div>
        <h1 class="text-2xl font-extrabold tracking-tight">${t('appName')}</h1>
        <p class="text-blue-200 text-xs font-medium">${t('tagline')}</p>
      </div>

      <!-- Login / Sign Up Card -->
      <form onsubmit="handleAuthSubmit(event)" class="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl space-y-3.5">
        <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-2xl">
          <button type="button" onclick="state.authMode='signin'; renderAuthView();"
            class="py-2 rounded-xl text-xs transition-all cursor-pointer ${!isSignUp ? 'bg-blue-900 text-white font-extrabold shadow' : 'text-slate-600 font-semibold'}">
            ${t('signInTab')}
          </button>
          <button type="button" onclick="state.authMode='signup'; renderAuthView();"
            class="py-2 rounded-xl text-xs transition-all cursor-pointer ${isSignUp ? 'bg-blue-900 text-white font-extrabold shadow' : 'text-slate-600 font-semibold'}">
            ${t('signUpTab')}
          </button>
        </div>

        <div>
          <h2 class="text-lg font-extrabold text-slate-900">${isSignUp ? t('signupTitle') : t('loginTitle')}</h2>
          <p class="text-xs text-slate-500 mt-0.5">${isSignUp ? t('signupSub') : t('loginSub')}</p>
        </div>

        ${isSignUp ? `
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">${t('nameLabel')}</label>
            <input id="auth-name" type="text" required placeholder="${t('namePlaceholder')}"
              class="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-blue-800 focus:outline-none text-sm font-medium" />
          </div>
        ` : ''}

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${t('phoneLabel')}</label>
          <input id="auth-phone" type="tel" required placeholder="${t('phonePlaceholder')}"
            class="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-blue-800 focus:outline-none text-sm font-medium" />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">${t('passwordLabel')}</label>
          <div class="relative">
            <input id="auth-password" type="password" required minlength="4" placeholder="${t('passwordPlaceholder')}"
              class="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-blue-800 focus:outline-none text-sm font-medium" />
            <button type="button" onclick="toggleAuthPasswordVisibility()" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
              <i id="auth-pass-icon" class="fa-solid fa-eye"></i>
            </button>
          </div>
        </div>

        <button type="submit"
          class="w-full py-3.5 rounded-2xl bg-blue-900 hover:bg-blue-950 text-white font-extrabold text-base shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2 tap-card cursor-pointer">
          <span>${isSignUp ? t('registerBtn') : t('enterBtn')}</span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </form>
    </div>
  `;
}

function toggleAuthPasswordVisibility() {
  const passInput = document.getElementById('auth-password');
  const passIcon = document.getElementById('auth-pass-icon');
  if (!passInput) return;
  const isHidden = passInput.type === 'password';
  passInput.type = isHidden ? 'text' : 'password';
  if (passIcon) passIcon.className = isHidden ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const isSignUp = state.authMode === 'signup';
  const rawName = document.getElementById('auth-name')?.value.trim();
  const phone = document.getElementById('auth-phone')?.value.trim();
  const password = document.getElementById('auth-password')?.value.trim();
  if (!phone || !password || (isSignUp && !rawName)) return;

  const defaultGreetingName = state.lang === 'bn' ? 'ব্যবহারকারী' : 'User';
  const name = rawName || defaultGreetingName;

  state.user = { name, phone };
  updateStaticChromes();
  navigate('home');

  const locModal = document.getElementById('location-modal');
  if (locModal && !state.locationGranted) {
    const titleEl = document.getElementById('loc-modal-title');
    const descEl = document.getElementById('loc-modal-desc');
    const allowEl = document.getElementById('loc-btn-allow');
    const defEl = document.getElementById('loc-btn-default');
    const isBn = state.lang === 'bn';
    if (titleEl) titleEl.textContent = isBn ? 'লোকেশন অনুমতি দিন' : 'Allow GPS Location';
    if (descEl) descEl.textContent = isBn
      ? 'আপনার নিকটবর্তী হাসপাতাল এবং ফ্রি বা কাছের ডাক্তারদের সবার আগে দেখানোর জন্য GPS লোকেশন চালু করুন।'
      : 'Enable GPS location so we can show your nearest hospitals and prioritize free or closest doctors.';
    if (allowEl) allowEl.textContent = isBn ? 'অনুমতি দিন (Allow GPS)' : 'Allow GPS Location';
    if (defEl) defEl.textContent = isBn ? 'ডিফল্ট এলাকা ব্যবহার করুন (সিলেট সদর)' : 'Use Default Area (Sylhet Sadar)';
    locModal.classList.remove('hidden');
  }
}

function grantLocation(useGps) {
  state.locationGranted = true;
  const locModal = document.getElementById('location-modal');
  if (locModal) locModal.classList.add('hidden');
  if (useGps && 'geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      () => {
        showToast(state.lang === 'bn' ? 'জিপিএস লোকেশন যুক্ত হয়েছে!' : 'GPS Location enabled!');
      },
      () => {
        showToast(state.lang === 'bn' ? 'সিলেট সদর এলাকা নির্ধারিত হয়েছে।' : 'Location set to Sylhet Sadar.');
      }
    );
  } else {
    showToast(state.lang === 'bn' ? 'সিলেট সদর এলাকা নির্ধারিত হয়েছে।' : 'Location set to Sylhet Sadar.');
  }
}

function renderHomeView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const userName = state.user ? state.user.name : (isBn ? 'বন্ধু' : 'Friend');

  const boxes = [
    {
      id: 'online',
      title: t('boxOnlineTitle'),
      sub: t('boxOnlineSub'),
      icon: 'fa-video',
      bg: 'from-teal-500 to-emerald-600',
      action: "navigate('online_hub')"
    },
    {
      id: 'offline',
      title: t('boxOfflineTitle'),
      sub: t('boxOfflineSub'),
      icon: 'fa-hospital-user',
      bg: 'from-sky-500 to-blue-600',
      action: "navigate('doctors', { selectedMode: 'offline', selectedSpecialty: 'all' })"
    },
    {
      id: 'ai',
      title: t('boxAiTitle'),
      sub: t('boxAiSub'),
      icon: 'fa-robot',
      bg: 'from-indigo-500 to-purple-600',
      action: "navigate('ai_chat')"
    },
    {
      id: 'hospitals',
      title: t('boxHospTitle'),
      sub: t('boxHospSub'),
      icon: 'fa-map-location-dot',
      bg: 'from-rose-500 to-pink-600',
      action: "navigate('hospitals')"
    },
    {
      id: 'tips',
      title: t('boxTipsTitle'),
      sub: t('boxTipsSub'),
      icon: 'fa-hand-holding-heart',
      bg: 'from-amber-500 to-orange-600',
      action: "navigate('health_tips')"
    },
    {
      id: 'medicine',
      title: t('boxMedTitle'),
      sub: t('boxMedSub'),
      icon: 'fa-pills',
      bg: 'from-emerald-600 to-teal-700',
      action: "navigate('medicine')"
    }
  ];

  main.innerHTML = `
    <div class="p-4 space-y-4 pb-8">
      <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between gap-2">
        <div>
          <p class="text-xs font-bold text-teal-600">${t('welcomeUser')}</p>
          <h1 class="text-xl font-extrabold text-slate-900 leading-tight">${userName}</h1>
          <p class="text-xs text-slate-500 mt-0.5">${t('homeSub')}</p>
        </div>
        <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
          <button type="button" onclick="switchLanguage('en')"
            class="px-2.5 py-1 rounded-lg text-xs ${!isBn ? 'bg-teal-600 text-white font-extrabold shadow' : 'text-slate-600 font-semibold'}">
            EN
          </button>
          <button type="button" onclick="switchLanguage('bn')"
            class="px-2.5 py-1 rounded-lg text-xs ${isBn ? 'bg-teal-600 text-white font-extrabold shadow' : 'text-slate-600 font-semibold'}">
            বাংলা
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3.5">
        ${boxes.map(b => `
          <button type="button" onclick="${b.action}"
            class="tap-card text-left bg-gradient-to-br ${b.bg} text-white rounded-3xl p-4 shadow-lg flex flex-col justify-between min-h-[154px]">
            <div class="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl shadow-inner">
              <i class="fa-solid ${b.icon}"></i>
            </div>
            <div class="mt-3">
              <h2 class="font-extrabold text-base leading-snug">${b.title}</h2>
              <p class="text-[11px] text-white/90 leading-tight mt-1">${b.sub}</p>
            </div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}