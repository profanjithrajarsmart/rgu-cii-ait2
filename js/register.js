/* ============================================================
   REGISTRATION FORM LOGIC — register.js
   ============================================================ */
'use strict';

let currentStep = 1;
let otpSent = false;
let otpValue = '';
let otpTimerInterval = null;

/* ─── STEP NAVIGATION ────────────────────────────────────────── */
window.nextStep = function(step) {
  if (!validateStep(step)) return;

  if (step === 1) {
    goToStep(2);
    populateReview();
  } else if (step === 2) {
    if (!validateOTP()) return;
    goToStep(3);
    populateReview();
  }
};

window.prevStep = function(step) {
  goToStep(step - 1);
};

function goToStep(step) {
  currentStep = step;
  document.querySelectorAll('.form-step').forEach(s => s.classList.add('hidden'));
  document.getElementById(`formStep${step}`)?.classList.remove('hidden');

  // Update progress bar
  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;
  const fill = document.getElementById('progressFill');
  if (fill) fill.style.width = pct + '%';

  // Update step indicators
  document.querySelectorAll('.fp-step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 < step) s.classList.add('done');
    else if (i + 1 === step) s.classList.add('active');
  });

  // Update sidebar steps
  document.querySelectorAll('.step-num').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i < step - 1) s.classList.add('done');
    else if (i === step - 1) s.classList.add('active');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── VALIDATION ─────────────────────────────────────────────── */
function validateStep(step) {
  let valid = true;

  if (step === 1) {
    const fields = [
      { id: 'firstName', rule: v => v.trim().length >= 2, message: 'Enter your first name (min 2 chars)' },
      { id: 'lastName',  rule: v => v.trim().length >= 2, message: 'Enter your last name' },
      { id: 'regNumber', rule: v => v.trim().length >= 5, message: 'Enter a valid register number' },
      { id: 'department',rule: v => v !== '',             message: 'Please select your department' },
      { id: 'year',      rule: v => v !== '',             message: 'Please select your year' },
    ];
    valid = FormHelper.validate(fields);
  }

  if (step === 2) {
    const emailOk = FormHelper.validate([
      { id: 'email', rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Enter a valid email address' }
    ]);
    const mobileOk = FormHelper.validate([
      { id: 'mobile', rule: v => /^[6-9]\d{9}$/.test(v.replace(/\s/g, '')), message: 'Enter valid 10-digit mobile number' }
    ]);
    valid = emailOk && mobileOk;

    if (!otpSent) {
      showToast('Please send and verify your email OTP first.', 'warning');
      return false;
    }
  }

  return valid;
}

function validateOTP() {
  const digits = ['otp1','otp2','otp3','otp4','otp5','otp6'].map(id => document.getElementById(id)?.value || '');
  const entered = digits.join('');
  if (entered.length < 6) {
    showToast('Please enter the 6-digit OTP sent to your email.', 'error');
    return false;
  }
  // In production, validate against server. For demo, accept any 6 digits.
  if (entered !== otpValue && otpValue !== '') {
    showToast('Incorrect OTP. Please try again.', 'error');
    return false;
  }
  return true;
}

/* ─── OTP SYSTEM ─────────────────────────────────────────────── */
window.sendOTP = function() {
  const email = document.getElementById('email')?.value;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address first.', 'error');
    return;
  }

  // Generate mock OTP (in production, call backend API)
  otpValue = Math.floor(100000 + Math.random() * 900000).toString();
  otpSent = true;

  const otpGroup = document.getElementById('otpGroup');
  if (otpGroup) otpGroup.style.display = 'block';

  const sendBtn = document.getElementById('sendOtpBtn');
  if (sendBtn) { sendBtn.textContent = 'OTP Sent ✓'; sendBtn.classList.add('sent'); sendBtn.disabled = true; }

  showToast(`OTP sent to ${email}. (Demo OTP: ${otpValue})`, 'success', 6000);
  startOTPTimer();
  initOTPInputs();
};

function startOTPTimer() {
  let seconds = 60;
  const countdown = document.getElementById('otpCountdown');
  const timerEl = document.getElementById('otpTimer');
  const resendBtn = document.getElementById('resendBtn');

  if (otpTimerInterval) clearInterval(otpTimerInterval);
  if (countdown) countdown.textContent = seconds;
  if (resendBtn) resendBtn.classList.add('hidden');
  if (timerEl) timerEl.classList.remove('hidden');

  otpTimerInterval = setInterval(() => {
    seconds--;
    if (countdown) countdown.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(otpTimerInterval);
      if (timerEl) timerEl.classList.add('hidden');
      if (resendBtn) resendBtn.classList.remove('hidden');
    }
  }, 1000);
}

function initOTPInputs() {
  const digits = document.querySelectorAll('.otp-digit');
  digits.forEach((input, i) => {
    input.addEventListener('input', e => {
      const val = e.target.value.replace(/\D/g, '');
      e.target.value = val.slice(-1);
      if (val && i < digits.length - 1) digits[i + 1].focus();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !input.value && i > 0) digits[i - 1].focus();
    });
    input.addEventListener('paste', e => {
      const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
      pasted.split('').forEach((ch, idx) => { if (digits[idx]) digits[idx].value = ch; });
      e.preventDefault();
    });
  });
}

/* ─── REVIEW CARD POPULATE ───────────────────────────────────── */
function populateReview() {
  const rc = document.getElementById('reviewContent');
  if (!rc) return;

  const get = id => document.getElementById(id)?.value || '—';
  const getOpt = id => {
    const el = document.getElementById(id);
    return el?.options[el.selectedIndex]?.text || '—';
  };

  rc.innerHTML = `
    <div class="rv-section">
      <div class="rv-label">Personal Information</div>
      <div class="rv-row"><span class="rv-key">Full Name</span><span class="rv-val">${get('firstName')} ${get('lastName')}</span></div>
      <div class="rv-row"><span class="rv-key">Register Number</span><span class="rv-val">${get('regNumber')}</span></div>
      <div class="rv-row"><span class="rv-key">Department</span><span class="rv-val">${getOpt('department')}</span></div>
      <div class="rv-row"><span class="rv-key">Year</span><span class="rv-val">${getOpt('year')}</span></div>
      <div class="rv-row"><span class="rv-key">Batch</span><span class="rv-val">${get('batch')}</span></div>
      <div class="rv-row"><span class="rv-key">AI Experience</span><span class="rv-val">${getOpt('aiExperience')}</span></div>
    </div>
    <div class="rv-section">
      <div class="rv-label">Contact Information</div>
      <div class="rv-row"><span class="rv-key">Email</span><span class="rv-val">${get('email')}</span></div>
      <div class="rv-row"><span class="rv-key">Mobile</span><span class="rv-val">+91 ${get('mobile')}</span></div>
      <div class="rv-row"><span class="rv-key">WhatsApp</span><span class="rv-val">${get('whatsapp') || 'Same as mobile'}</span></div>
      <div class="rv-row"><span class="rv-key">Faculty Mentor</span><span class="rv-val">${get('mentor') || '—'}</span></div>
    </div>
  `;
}

/* ─── FORM SUBMIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const terms = document.getElementById('termsCheck');
    const termsErr = document.getElementById('termsError');
    if (!terms?.checked) {
      if (termsErr) termsErr.style.display = 'block';
      showToast('Please accept the terms & conditions.', 'error');
      return;
    }
    if (termsErr) termsErr.style.display = 'none';

    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const spinner = document.getElementById('submitSpinner');

    submitBtn.disabled = true;
    submitText.textContent = 'Submitting...';
    spinner?.classList.remove('hidden');

    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));

    // Generate registration ID
    const regId = `REG-AIT2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const successIdEl = document.getElementById('successRegId');
    if (successIdEl) successIdEl.textContent = regId;

    // Save to localStorage
    const regData = {
      id: regId,
      name: `${document.getElementById('firstName')?.value} ${document.getElementById('lastName')?.value}`,
      email: document.getElementById('email')?.value,
      department: document.getElementById('department')?.value,
      registeredAt: new Date().toISOString()
    };
    Storage.set('registration', regData);

    // Hide form, show success
    document.getElementById('reg-form-wrap') || document.querySelector('.reg-form-wrap');
    form.closest('.reg-form-card')?.classList.add('hidden');
    document.querySelector('.form-progress')?.classList.add('hidden');
    document.getElementById('regSuccess')?.classList.remove('hidden');

    showToast('🎉 Registration successful! Check your email for confirmation.', 'success', 6000);

    // Update live count
    let count = parseInt(localStorage.getItem('regCount') || '312');
    count++;
    localStorage.setItem('regCount', count);
  });
});
