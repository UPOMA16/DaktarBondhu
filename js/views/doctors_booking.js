// ==========================================
// DOCTORS LIST, DETAIL, BOOKING & QUEUE
// ==========================================
function renderDoctorsView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const isOffline = state.selectedMode === 'offline';
  const docs = getSortedDoctors(state.selectedSpecialty, state.searchQuery);

  const specs = [
    { id: 'all', label: t('specAll') },
    { id: 'heart', label: t('specHeart') },
    { id: 'kidney', label: t('specKidney') },
    { id: 'skin', label: t('specSkin') },
    { id: 'child', label: t('specChild') }
  ];

  main.innerHTML = `
    ${renderTopNav(isOffline ? t('boxOfflineTitle') : t('consultCardTitle'))}
    <div class="p-4 space-y-3.5 pb-8">
      <div class="relative">
        <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
        <input type="text" value="${state.searchQuery}" oninput="updateDoctorSearch(this.value)"
          placeholder="${t('searchPlaceholder')}"
          class="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 focus:border-teal-500 focus:outline-none text-sm font-medium shadow-sm" />
      </div>

      <div class="bg-emerald-50 border border-emerald-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-emerald-800 flex items-center gap-2">
        <i class="fa-solid fa-arrow-up-wide-short text-emerald-600"></i>
        <span>${t('priorityBanner')}</span>
      </div>

      <div class="flex gap-2 overflow-x-auto pb-1">
        ${specs.map(s => `
          <button onclick="filterDoctorSpecialty('${s.id}')"
            class="px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${state.selectedSpecialty === s.id ? 'bg-teal-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200'}">
            ${s.label}
          </button>
        `).join('')}
      </div>

      <div class="space-y-3">
        ${docs.map(doc => {
          const rating = getDoctorRating(doc);
          const feeText = doc.fee === 0
            ? `<span class="text-emerald-700 font-extrabold">${t('freeBadge')}</span>`
            : isOffline
              ? `<span class="text-slate-900 font-extrabold">৳${doc.fee}</span> <span class="text-[11px] text-sky-700 font-bold">(${t('advance20Label')} ৳${Math.round(doc.fee * 0.2)})</span>`
              : `<span class="text-slate-900 font-extrabold">৳${doc.fee}</span>`;

          return `
            <div onclick="navigate('doctor_detail', { selectedDoctorId: '${doc.id}' })"
              class="tap-card bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3 cursor-pointer">
              <div class="flex items-start gap-3">
                <div class="w-14 h-14 rounded-2xl ${doc.avatarBg} flex items-center justify-center text-2xl font-extrabold shrink-0">
                  <i class="fa-solid ${doc.gender === 'F' ? 'fa-user-doctor' : 'fa-stethoscope'}"></i>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-1">
                    <h3 class="font-extrabold text-base text-slate-900 truncate">${isBn ? doc.nameBn : doc.nameEn}</h3>
                    <span class="text-xs font-bold text-amber-600 shrink-0"><i class="fa-solid fa-star"></i> ${rating} (${doc.ratingCount})</span>
                  </div>
                  <p class="text-xs font-bold text-teal-700">${isBn ? doc.specBn : doc.specEn}</p>
                  <p class="text-xs text-slate-600 mt-1 line-clamp-1">
                    <i class="fa-solid fa-hospital text-teal-600 mr-1"></i>
                    ${isBn ? doc.hospitalBn : doc.hospitalEn}
                  </p>
                </div>
              </div>

              <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span class="text-slate-500">${t('feeLabel')}</span> ${feeText}
                </div>
                <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold">
                  <i class="fa-solid fa-location-dot text-rose-500 mr-1"></i>${doc.distanceKm} km ${t('away')}
                </span>
              </div>

              ${isOffline ? `
                <div class="bg-sky-50 rounded-xl px-3 py-2 text-xs font-bold text-sky-800 flex items-center justify-between">
                  <span>${t('chamberQueueNow')} #${doc.chamberServing}</span>
                  <span>${isBn ? `পরবর্তী সিরিয়াল #${doc.nextOfflineSerial}` : `Next Serial #${doc.nextOfflineSerial}`}</span>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function updateDoctorSearch(val) {
  state.searchQuery = val;
  renderDoctorsView();
}

function filterDoctorSpecialty(spec) {
  state.selectedSpecialty = spec;
  renderDoctorsView();
}

function renderDoctorDetailView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const isOffline = state.selectedMode === 'offline';
  const doc = doctorsDB.find(d => d.id === state.selectedDoctorId) || doctorsDB[0];

  main.innerHTML = `
    ${renderTopNav(isBn ? doc.nameBn : doc.nameEn)}
    <div class="p-4 space-y-4 pb-8">
      <div class="bg-white rounded-3xl p-5 shadow-md border border-slate-100 space-y-4">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl ${doc.avatarBg} flex items-center justify-center text-3xl shrink-0">
            <i class="fa-solid fa-user-doctor"></i>
          </div>
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">${isBn ? doc.nameBn : doc.nameEn}</h2>
            <p class="text-sm font-bold text-teal-700">${isBn ? doc.specBn : doc.specEn}</p>
            <p class="text-xs text-slate-500 mt-0.5">${isBn ? doc.degreeBn : doc.degreeEn}</p>
          </div>
        </div>

        <div class="bg-slate-50 rounded-2xl p-3.5 space-y-2 text-sm">
          <div class="flex items-start gap-2">
            <i class="fa-solid fa-hospital text-teal-600 mt-1"></i>
            <div>
              <p class="text-xs text-slate-500 font-bold">${isBn ? 'হাসপাতাল / চেম্বার' : 'Hospital / Chamber'}</p>
              <p class="font-bold text-slate-900">${isBn ? doc.hospitalBn : doc.hospitalEn}</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-bold">
            <span class="text-amber-600"><i class="fa-solid fa-star"></i> ${getDoctorRating(doc)} (${doc.ratingCount} ${t('reviewsCount')})</span>
            <span class="text-slate-700"><i class="fa-solid fa-clock text-teal-600 mr-1"></i>${doc.timeSlot}</span>
          </div>
        </div>

        ${isOffline ? `
          <div class="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 text-xs space-y-1">
            <p class="font-extrabold text-sky-900">${t('chamberQueueNow')} #${doc.chamberServing} (${isBn ? `শেষ হয়েছে #${doc.chamberFinished}` : `Finished #${doc.chamberFinished}`})</p>
            <p class="text-sky-700 font-semibold">${isBn ? `অফলাইন বুকিংয়ে মাত্র ২০% অগ্রিম পরিশোধ করতে হবে।` : `Offline booking requires only 20% advance payment.`}</p>
          </div>
        ` : ''}

        <button onclick="state.paymentCompleted=false; navigate('booking')"
          class="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 tap-card">
          <i class="fa-solid fa-calendar-check"></i>
          <span>${t('bookGreenBtn')}</span>
        </button>
      </div>
    </div>
  `;
}

function renderBookingView() {
  const main = document.getElementById('main-content');
  const isBn = state.lang === 'bn';
  const isOffline = state.selectedMode === 'offline';
  const doc = doctorsDB.find(d => d.id === state.selectedDoctorId) || doctorsDB[0];
  const payable = isOffline ? Math.round(doc.fee * 0.2) : doc.fee;
  const slots = ['05:30 PM', '06:45 PM', '08:15 PM', '09:00 PM'];
  const methods = [
    { id: 'bkash', label: 'bKash', color: 'border-pink-500 bg-pink-50 text-pink-700' },
    { id: 'nagad', label: 'Nagad', color: 'border-orange-500 bg-orange-50 text-orange-700' },
    { id: 'rocket', label: 'Rocket', color: 'border-purple-500 bg-purple-50 text-purple-700' }
  ];
  const canConfirm = payable === 0 || state.paymentCompleted;

  main.innerHTML = `
    ${renderTopNav(t('bookingTitle'))}
    <div class="p-4 space-y-4 pb-8">
      <div class="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
        <h3 class="font-extrabold text-base text-slate-900">${isBn ? doc.nameBn : doc.nameEn}</h3>
        <p class="text-xs text-slate-600 mt-0.5"><i class="fa-solid fa-hospital text-teal-600 mr-1"></i>${isBn ? doc.hospitalBn : doc.hospitalEn}</p>
        <p class="text-xs font-bold text-teal-700 mt-1">${isOffline ? t('offlinePayNote') : t('onlinePayNote')}</p>
        ${isOffline && doc.fee > 0 ? `
          <p class="text-[11px] text-slate-500 mt-1">
            ${isBn ? `মোট ভিজিট ৳${doc.fee} এর ২০% অগ্রিম = ৳${payable}` : `20% advance of ৳${doc.fee} total fee = ৳${payable}`}
          </p>
        ` : ''}
      </div>

      <div class="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-2.5">
        <h4 class="font-extrabold text-sm text-slate-900">${t('selectTime')}</h4>
        <div class="grid grid-cols-2 gap-2">
          ${slots.map(s => `
            <button type="button" onclick="state.selectedSlot='${s}'; renderBookingView();"
              class="py-2.5 px-3 rounded-xl text-xs font-extrabold border-2 ${state.selectedSlot === s ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200 text-slate-700'}">
              ${s}
            </button>
          `).join('')}
        </div>
      </div>

      ${payable > 0 ? `
        <div class="bg-white rounded-3xl p-4 border-2 ${state.paymentCompleted ? 'border-emerald-400' : 'border-slate-100'} shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-extrabold text-sm text-slate-900">${t('paymentMethod')}</h4>
            <span class="text-base font-extrabold text-teal-700">৳${payable}</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            ${methods.map(m => `
              <button type="button" onclick="state.selectedPayment='${m.id}'; state.paymentCompleted=false; renderBookingView();"
                class="py-3 rounded-2xl text-sm font-extrabold border-2 ${state.selectedPayment === m.id ? m.color : 'border-slate-200 text-slate-600'}">
                ${m.label}
              </button>
            `).join('')}
          </div>

          ${state.paymentCompleted ? `
            <div class="w-full py-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 font-extrabold text-sm text-center">
              <i class="fa-solid fa-circle-check mr-1"></i> ${t('paymentCompletedBadge')} (${state.selectedPayment.toUpperCase()} • ৳${payable})
            </div>
          ` : `
            <button type="button" onclick="completeStepOnePayment(${payable})"
              class="w-full py-3.5 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 tap-card">
              <i class="fa-solid fa-wallet"></i>
              <span>${t('payNowStepBtn')} (${state.selectedPayment.toUpperCase()} • ৳${payable})</span>
            </button>
          `}
        </div>
      ` : ''}

      <div class="bg-slate-900 text-white rounded-3xl p-5 space-y-4 shadow-xl">
        <div class="flex items-center justify-between">
          <span class="text-sm text-slate-300 font-semibold">${t('totalPayable')}</span>
          <span class="text-2xl font-extrabold text-emerald-400">${payable === 0 ? t('freeBadge') : `৳${payable}`}</span>
        </div>
        <button type="button" onclick="confirmBooking()" ${!canConfirm ? 'disabled' : ''}
          class="w-full py-4 rounded-2xl font-extrabold text-base shadow-lg transition-all ${canConfirm ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950 tap-card cursor-pointer' : 'bg-slate-700 text-slate-400 cursor-not-allowed'}">
          ${payable === 0 ? t('confirmFreeBtn') : t('confirmPayBtn')}
        </button>
      </div>
    </div>
  `;
}

function completeStepOnePayment(amount) {
  state.paymentCompleted = true;
  const methodLabel = state.selectedPayment.toUpperCase();
  showToast(
    state.lang === 'bn'
      ? `${methodLabel}-এ ৳${amount} পেমেন্ট সফল হয়েছে! এখন অ্যাপয়েন্টমেন্ট নিশ্চিত করুন।`
      : `৳${amount} paid via ${methodLabel}! Now tap Confirm Appointment.`
  );
  renderBookingView();
}

function confirmBooking() {
  const isOffline = state.selectedMode === 'offline';
  const doc = doctorsDB.find(d => d.id === state.selectedDoctorId) || doctorsDB[0];
  const payable = isOffline ? Math.round(doc.fee * 0.2) : doc.fee;
  if (payable > 0 && !state.paymentCompleted) {
    showToast(
      state.lang === 'bn'
        ? 'অনুগ্রহ করে আগে পেমেন্ট সম্পন্ন করুন।'
        : 'Please complete payment first.',
      'fa-circle-exclamation'
    );
    return;
  }

  const serial = isOffline ? doc.nextOfflineSerial : 12;
  const serving = isOffline ? doc.chamberServing : 9;

  state.activeAppointment = {
    doctorId: doc.id,
    mode: state.selectedMode,
    slot: state.selectedSlot,
    serial,
    serving
  };
  state.paymentCompleted = false;

  updateStaticChromes();
  showToast(
    state.lang === 'bn'
      ? `অ্যাপয়েন্টমেন্ট নিশ্চিত! আপনার সিরিয়াল নম্বর #${serial}`
      : `Appointment Confirmed! Your Serial Number is #${serial}`
  );
  openQueueModal();
  navigate('home');
}

function openQueueModal() {
  const modal = document.getElementById('queue-modal');
  const body = document.getElementById('queue-modal-body');
  if (!modal || !body || !state.activeAppointment) return;

  const isBn = state.lang === 'bn';
  const appt = state.activeAppointment;
  const doc = doctorsDB.find(d => d.id === appt.doctorId) || doctorsDB[0];
  const ahead = Math.max(0, appt.serial - appt.serving);

  body.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="w-28 h-28 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-4 border-emerald-200 shadow-xl mx-auto flex flex-col items-center justify-center" style="border-radius: 50%;">
        <span class="text-[11px] font-bold uppercase tracking-wider opacity-90">${t('serialShort')}</span>
        <span class="text-4xl font-extrabold leading-none mt-0.5">#${appt.serial}</span>
        <span class="text-xs mt-1"><i class="fa-solid fa-circle-check"></i></span>
      </div>

      <div>
        <h4 class="font-extrabold text-lg text-slate-900">${isBn ? doc.nameBn : doc.nameEn}</h4>
        <p class="text-xs text-slate-600 mt-0.5"><i class="fa-solid fa-hospital text-teal-600 mr-1"></i>${isBn ? doc.hospitalBn : doc.hospitalEn}</p>
      </div>

      <div class="grid grid-cols-3 gap-2 bg-slate-50 rounded-2xl p-3 border border-slate-200 text-center">
        <div>
          <p class="text-[11px] text-slate-500 font-bold">${t('currentlyServing')}</p>
          <p class="text-lg font-extrabold text-teal-700">#${appt.serving}</p>
        </div>
        <div>
          <p class="text-[11px] text-slate-500 font-bold">${t('aheadOfYou')}</p>
          <p class="text-lg font-extrabold text-amber-600">${ahead} ${t('people')}</p>
        </div>
        <div>
          <p class="text-[11px] text-slate-500 font-bold">${t('estTime')}</p>
          <p class="text-sm font-extrabold text-slate-900 mt-0.5">${appt.slot}</p>
        </div>
      </div>

      <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2.5 text-left">
        <p class="text-xs font-extrabold text-amber-900">${t('rateDoctorTitle')}</p>
        <div class="flex items-center justify-center gap-2 text-2xl text-amber-500" id="review-stars">
          ${[1, 2, 3, 4, 5].map(star => `
            <button type="button" onclick="selectReviewStar(${star})" class="tap-card">
              <i id="star-icon-${star}" class="fa-solid fa-star"></i>
            </button>
          `).join('')}
        </div>
        <button type="button" onclick="submitDoctorReview()"
          class="w-full py-3 rounded-xl bg-teal-600 text-white font-extrabold text-sm shadow tap-card">
          ${t('submitReviewBtn')}
        </button>
      </div>
    </div>
  `;
  state.selectedReviewStars = 5;
  modal.classList.remove('hidden');
}

function selectReviewStar(stars) {
  state.selectedReviewStars = stars;
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById(`star-icon-${i}`);
    if (el) {
      el.className = i <= stars ? 'fa-solid fa-star text-amber-500' : 'fa-regular fa-star text-slate-300';
    }
  }
}

function submitDoctorReview() {
  if (state.activeAppointment) {
    const doc = doctorsDB.find(d => d.id === state.activeAppointment.doctorId);
    if (doc) {
      doc.ratingSum += (state.selectedReviewStars || 5);
      doc.ratingCount += 1;
    }
    state.activeAppointment = null;
    updateStaticChromes();
  }
  closeQueueModal();
  showToast(state.lang === 'bn' ? 'আপনার মূল্যবান রিভিউ যুক্ত হয়েছে!' : 'Thank you! Your review has been added.');
  renderCurrentView();
}

function closeQueueModal() {
  const modal = document.getElementById('queue-modal');
  if (modal) modal.classList.add('hidden');
}