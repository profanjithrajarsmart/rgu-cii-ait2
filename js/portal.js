/* ============================================================
   TRAINING PORTAL — SPECIFIC JAVASCRIPT
   ============================================================ */

'use strict';

// Active tab switcher
window.switchPortalTab = function(tabId, btn) {
  // Hide all contents
  document.querySelectorAll('.portal-tab-content').forEach(el => el.classList.add('hidden'));
  // Show target content
  document.getElementById(tabId)?.classList.remove('hidden');
  
  // Deactivate all buttons
  btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  // Activate clicked button
  btn.classList.add('active');
};

// Portal Login handler
window.handlePortalLogin = async function(e) {
  e.preventDefault();
  
  const regIdInput = document.getElementById('portalRegId');
  const emailInput = document.getElementById('portalEmail');
  const btnText = document.getElementById('loginBtnText');
  const spinner = document.getElementById('loginSpinner');
  const submitBtn = e.target.querySelector('button[type="submit"]');

  const regId = regIdInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();

  // Basic validation rules
  if (!window.FormHelper.required(regId) || !window.FormHelper.email(email)) {
    window.showToast('⚠️ Please enter a valid Registration ID and email address.', 'error');
    return;
  }

  // Visual feedback
  submitBtn.disabled = true;
  if (btnText) btnText.textContent = 'Verifying...';
  if (spinner) spinner.classList.remove('hidden');

  // Simulated API call latency
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Simulated login validation
  // Accept any ID matching REG-AIT2026-XXXX or demo registration
  const pattern = /^REG-AIT2026-\d{4}$/i;
  const isDemo = regId === 'REG-AIT2026-4512' && email === 'priya@example.com';
  
  if (pattern.test(regId) || isDemo) {
    let name = 'Student Participant';
    if (isDemo) {
      name = 'Priya Raghunathan';
    } else {
      // Create a nice name from email local-part
      const local = email.split('@')[0];
      name = local.split(/[._-]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }

    const userData = { regId, email, name };
    
    // Store session
    window.Storage.set('user_session', userData);

    // Reset loading state
    submitBtn.disabled = false;
    if (btnText) btnText.textContent = '🚀 Access Portal';
    if (spinner) spinner.classList.add('hidden');

    window.showToast(`🎉 Access Granted! Welcome back, ${name}.`, 'success');
    e.target.reset();
    
    // Refresh view
    checkPortalSession();
  } else {
    // Reset loading state
    submitBtn.disabled = false;
    if (btnText) btnText.textContent = '🚀 Access Portal';
    if (spinner) spinner.classList.add('hidden');

    window.showToast('❌ Invalid Registration ID or email. Please check your credentials.', 'error');
  }
};

// Handle logging out
window.handleLogout = function() {
  window.Storage.remove('user_session');
  window.showToast('ℹ️ Signed out of Learning Portal.', 'info');
  checkPortalSession();
};

// Check if user is logged in and swap cards
function checkPortalSession() {
  const session = window.Storage.get('user_session');
  const loginPanel = document.getElementById('loginPanel');
  const portalDashboard = document.getElementById('portalDashboard');
  const pucName = document.getElementById('pucName');
  const pucId = document.getElementById('pucId');

  if (session && loginPanel && portalDashboard) {
    loginPanel.classList.add('hidden');
    portalDashboard.classList.remove('hidden');

    if (pucName) pucName.textContent = session.name;
    if (pucId) pucId.textContent = session.regId;
  } else {
    portalDashboard?.classList.add('hidden');
    loginPanel?.classList.remove('hidden');
  }
}

// Check session on DOM content loaded
document.addEventListener('DOMContentLoaded', () => {
  checkPortalSession();
});
