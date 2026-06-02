/* ============================================================
   ADMIN & STUDENT DASHBOARD — SPECIFIC INTERACTION JAVASCRIPT
   AI Tiruvizha 2026 | Rathinam Global University
   ============================================================ */

'use strict';

// Global Database State
let registrants = [];
let ideas = [];
let activityLogs = [];

// Pagination State
let regCurrentPage = 1;
const regRowsPerPage = 6;

// Default Mock Data Roster
const DEFAULT_REGISTRANTS = [
  { id: 'REG-AIT2026-4512', name: 'Priya Raghunathan', email: 'priya@example.com', department: 'CSE', year: '4th Year', mobile: '9876543210', status: 'Confirmed', day1CheckIn: true, day2CheckIn: true, experience: 'intermediate', date: '01 Jun 2026' },
  { id: 'REG-AIT2026-4513', name: 'Arjun Selvakumar', email: 'arjun@example.com', department: 'ECE', year: '4th Year', mobile: '9123456789', status: 'Confirmed', day1CheckIn: true, day2CheckIn: false, experience: 'beginner', date: '01 Jun 2026' },
  { id: 'REG-AIT2026-4514', name: 'Kavitha Subramanian', email: 'kavitha@example.com', department: 'IT', year: '4th Year', mobile: '9087654321', status: 'Confirmed', day1CheckIn: true, day2CheckIn: true, experience: 'advanced', date: '01 Jun 2026' },
  { id: 'REG-AIT2026-4515', name: 'Dinesh Kumar R.', email: 'dinesh@example.com', department: 'AIDS', year: '4th Year', mobile: '9988776655', status: 'Confirmed', day1CheckIn: false, day2CheckIn: false, experience: 'intermediate', date: '01 Jun 2026' },
  { id: 'REG-AIT2026-4516', name: 'Meenakshi V.', email: 'meenakshi@example.com', department: 'MECH', year: '4th Year', mobile: '9443322110', status: 'Pending', day1CheckIn: false, day2CheckIn: false, experience: 'beginner', date: '02 Jun 2026' },
  { id: 'REG-AIT2026-4517', name: 'Suresh Babu K.', email: 'suresh@example.com', department: 'MBA', year: 'Final Year', mobile: '9876123450', status: 'Confirmed', day1CheckIn: true, day2CheckIn: false, experience: 'beginner', date: '02 Jun 2026' },
  { id: 'REG-AIT2026-4518', name: 'Lakshmi Priya S.', email: 'lakshmi@example.com', department: 'CSBS', year: '4th Year', mobile: '9566778811', status: 'Confirmed', day1CheckIn: true, day2CheckIn: true, experience: 'advanced', date: '02 Jun 2026' },
  { id: 'REG-AIT2026-4519', name: 'Hariharan B.', email: 'hari@example.com', department: 'AIML', year: '3rd Year', mobile: '9344556677', status: 'Confirmed', day1CheckIn: true, day2CheckIn: true, experience: 'intermediate', date: '02 Jun 2026' },
  { id: 'REG-AIT2026-4520', name: 'Swetha Ramasamy', email: 'swetha@example.com', department: 'CSE', year: '4th Year', mobile: '9122334455', status: 'Confirmed', day1CheckIn: false, day2CheckIn: false, experience: 'intermediate', date: '02 Jun 2026' },
  { id: 'REG-AIT2026-4521', name: 'Manoj Kumar A.', email: 'manoj@example.com', department: 'IT', year: '4th Year', mobile: '9944551122', status: 'Pending', day1CheckIn: false, day2CheckIn: false, experience: 'beginner', date: '02 Jun 2026' }
];

const DEFAULT_IDEAS = [
  { id: 'idea-01', title: 'AI-Powered Early Cancer Detection System', team: 'Team NeuralMed', student: 'Priya Raghunathan', dept: 'CSE', domain: 'healthcare', status: 'Approved', likes: 28, tech: 'TensorFlow, CNN, Streamlit, OpenCV' },
  { id: 'idea-02', title: 'Smart Crop Disease Detection via Mobile AI', team: 'Team GreenBot', student: 'Arjun Selvakumar', dept: 'IT', domain: 'agriculture', status: 'Featured', likes: 35, tech: 'TFLite, MobileNetV3, Flutter, Firebase' },
  { id: 'idea-03', title: 'Personalized Tamil-Language AI Tutor', team: 'Team TamilAI', student: 'Kavitha Subramanian', dept: 'AIDS', domain: 'education', status: 'Featured', likes: 52, tech: 'LLaMA 3, LangChain, Whisper TTS, Gradio' },
  { id: 'idea-04', title: 'AI Traffic Management System for Coimbatore', team: 'Team SmartFlow', student: 'Dinesh Kumar R.', dept: 'ECE', domain: 'smart-city', status: 'Approved', likes: 41, tech: 'YOLOv8, OpenCV, Raspberry Pi, Python' },
  { id: 'idea-05', title: 'Predictive Maintenance AI for Industrial Machines', team: 'Team TechMech', student: 'Meenakshi V.', dept: 'MECH', domain: 'smart-city', status: 'Pending', likes: 19, tech: 'LSTM, IoT Sensors, InfluxDB, Grafana' },
  { id: 'idea-06', title: 'AI Credit Score for Unbanked Rural Populations', team: 'Team FinAI', student: 'Suresh Babu K.', dept: 'MBA', domain: 'fintech', status: 'Approved', likes: 33, tech: 'XGBoost, SHAP, FastAPI, PostgreSQL' }
];

const DEFAULT_LOGS = [
  { id: 'log-1', regId: 'REG-AIT2026-4512', name: 'Priya Raghunathan', day: 1, time: '09:05 AM', type: 'scanner' },
  { id: 'log-2', regId: 'REG-AIT2026-4514', name: 'Kavitha Subramanian', day: 1, time: '09:12 AM', type: 'scanner' },
  { id: 'log-3', regId: 'REG-AIT2026-4518', name: 'Lakshmi Priya S.', day: 1, time: '09:15 AM', type: 'scanner' },
  { id: 'log-4', regId: 'REG-AIT2026-4512', name: 'Priya Raghunathan', day: 2, time: '09:02 AM', type: 'scanner' }
];

// Initialize database
function initDatabase() {
  if (!localStorage.getItem('ait2026_registrants')) {
    localStorage.setItem('ait2026_registrants', JSON.stringify(DEFAULT_REGISTRANTS));
  }
  if (!localStorage.getItem('ait2026_ideas')) {
    localStorage.setItem('ait2026_ideas', JSON.stringify(DEFAULT_IDEAS));
  }
  if (!localStorage.getItem('ait2026_activity_logs')) {
    localStorage.setItem('ait2026_activity_logs', JSON.stringify(DEFAULT_LOGS));
  }

  registrants = JSON.parse(localStorage.getItem('ait2026_registrants'));
  ideas = JSON.parse(localStorage.getItem('ait2026_ideas'));
  activityLogs = JSON.parse(localStorage.getItem('ait2026_activity_logs'));

  // Sync with any student registration from registration page
  const mainReg = window.Storage.get('registration');
  if (mainReg && !registrants.some(r => r.id === mainReg.id)) {
    registrants.push({
      id: mainReg.id,
      name: mainReg.name,
      email: mainReg.email,
      department: mainReg.department,
      year: '4th Year',
      mobile: '9876543210',
      status: 'Confirmed',
      day1CheckIn: false,
      day2CheckIn: false,
      experience: 'beginner',
      date: new Date(mainReg.registeredAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'Short', year: 'numeric' })
    });
    localStorage.setItem('ait2026_registrants', JSON.stringify(registrants));
  }
}

// ─── LOGIN SCREEN TAB SWITCHER ───────────────────────────────────
window.switchDashTab = function(tabId, btn) {
  document.querySelectorAll('.dl-tab-content').forEach(el => el.classList.add('hidden'));
  document.getElementById(tabId)?.classList.remove('hidden');
  btn.parentElement.querySelectorAll('.dl-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
};

// ─── ADMIN PANEL SECTION SWITCHER ────────────────────────────────
window.switchDashSection = function(sectionId, link) {
  document.querySelectorAll('.dash-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(sectionId)?.classList.remove('hidden');
  link.parentElement.querySelectorAll('.ds-link').forEach(l => l.classList.remove('active'));
  link.classList.add('active');

  const title = link.textContent.trim();
  const titleEl = document.getElementById('dashPageTitle');
  if (titleEl) titleEl.textContent = title;

  // Render content dynamically based on section
  if (sectionId === 'overviewSec') {
    renderKPIs();
    renderDeptBars();
    renderProgressCircle();
  } else if (sectionId === 'registrantsSec') {
    renderRegistrantsTable();
  } else if (sectionId === 'attendanceSec') {
    renderAttendancePanel();
  } else if (sectionId === 'ideasSec') {
    renderIdeasPanel();
  } else if (sectionId === 'certSec') {
    renderCertificatesPanel();
  } else if (sectionId === 'reportSec') {
    renderReportsPanel();
  }
};

// ─── LOGIN & LOGOUT ──────────────────────────────────────────────
window.loginDashboard = async function(role) {
  const loginBtn = document.querySelector(`.dl-tab-content:not(.hidden) button`);
  const originalText = loginBtn ? loginBtn.textContent : '';

  if (loginBtn) {
    loginBtn.disabled = true;
    loginBtn.textContent = 'Verifying Credentials...';
  }

  await new Promise(resolve => setTimeout(resolve, 800));

  if (role === 'admin') {
    const adminId = document.getElementById('adminId').value.trim();
    const adminPass = document.getElementById('adminPass').value.trim();

    if (adminId === 'admin@rathinam.in' && adminPass === 'admin2026') {
      window.Storage.set('dash_session', { role: 'admin', name: 'Event Coordinator' });
      window.showToast('🔑 Access Granted. Welcome, Admin.', 'success');
      loadDashboardView();
    } else {
      window.showToast('❌ Invalid admin credentials. Use default values.', 'error');
    }
  } else if (role === 'student') {
    const regId = document.getElementById('studentRegId').value.trim();
    const email = document.getElementById('studentEmail').value.trim().toLowerCase();

    // Find student in roster
    const student = registrants.find(r => r.id.toLowerCase() === regId.toLowerCase() && r.email.toLowerCase() === email.toLowerCase());

    if (student) {
      window.Storage.set('dash_session', { role: 'student', name: student.name, regId: student.id, email: student.email });
      window.showToast(`👤 Welcome, ${student.name}! Loading student panel...`, 'success');
      loadDashboardView();
    } else {
      window.showToast('❌ Student Registration ID or email not found in roster.', 'error');
    }
  }

  if (loginBtn) {
    loginBtn.disabled = false;
    loginBtn.textContent = originalText;
  }
};

window.logoutDashboard = function() {
  window.Storage.remove('dash_session');
  window.showToast('Signed out successfully.', 'info');
  loadDashboardView();
};

// ─── RENDERING ACTIONS & STATS ───────────────────────────────────
function renderKPIs() {
  const totalReg = registrants.length;
  const day1Att = registrants.filter(r => r.day1CheckIn).length;
  const totalIdeas = ideas.length;
  const certified = registrants.filter(r => r.day1CheckIn && r.day2CheckIn).length;

  document.querySelectorAll('#overviewSec .kpi-card').forEach((card, idx) => {
    const numEl = card.querySelector('.kpi-num');
    const subEl = card.querySelector('.kpi-sub');
    
    if (idx === 0) {
      numEl.textContent = totalReg;
      numEl.dataset.target = totalReg;
      subEl.textContent = `Target: 700 students (${Math.round(totalReg/700*100)}%)`;
    } else if (idx === 1) {
      numEl.textContent = day1Att;
      numEl.dataset.target = day1Att;
      subEl.textContent = `${Math.round(day1Att/totalReg*100 || 0)}% of registered roster`;
    } else if (idx === 2) {
      numEl.textContent = totalIdeas;
      numEl.dataset.target = totalIdeas;
      subEl.textContent = `${ideas.filter(i => i.status === 'Featured').length} Featured in Idea Bank`;
    } else if (idx === 3) {
      numEl.textContent = certified;
      numEl.dataset.target = certified;
      subEl.textContent = `${certified} eligible for E-Certificates`;
    }
  });
}

function renderDeptBars() {
  const container = document.querySelector('#overviewSec .dept-bars');
  if (!container) return;

  // Calculate stats by department
  const depts = {};
  registrants.forEach(r => {
    depts[r.department] = (depts[r.department] || 0) + 1;
  });

  const maxVal = Math.max(...Object.values(depts), 1);
  container.innerHTML = Object.entries(depts)
    .sort((a,b) => b[1] - a[1])
    .map(([dept, count]) => {
      const pct = Math.round(count / maxVal * 100);
      return `
        <div class="dept-bar-item">
          <div class="dbi-label">${dept}</div>
          <div class="dbi-bar-wrap">
            <div class="dbi-bar" style="width:${pct}%; background:linear-gradient(90deg, var(--secondary), var(--cyan));"></div>
          </div>
          <div class="dbi-num">${count}</div>
        </div>
      `;
    }).join('');

  const totalEl = document.querySelector('#overviewSec .dcc-total');
  if (totalEl) totalEl.innerHTML = `Total: <strong>${registrants.length}</strong> of 700 target`;
}

function renderProgressCircle() {
  const pct = Math.round(registrants.length / 700 * 100);
  const strokeOffset = 314 - (314 * pct / 100);

  const circle = document.querySelector('#overviewSec .progress-circle circle:nth-child(2)');
  const pctText = document.querySelector('#overviewSec .pc-pct');
  const legend = document.querySelector('#overviewSec .pc-legend');

  if (circle) circle.setAttribute('stroke-dashoffset', strokeOffset);
  if (pctText) pctText.textContent = `${pct}%`;
  if (legend) {
    legend.innerHTML = `
      <div class="pcl-item"><div class="pcl-dot" style="background:linear-gradient(135deg,var(--secondary),var(--cyan));"></div><span>Registered: ${registrants.length}</span></div>
      <div class="pcl-item"><div class="pcl-dot" style="background:rgba(255,255,255,0.1);"></div><span>Target Remaining: ${700 - registrants.length}</span></div>
    `;
  }
}

// ─── REGISTRANTS DIRECTORY CONTROLS ──────────────────────────────
function renderRegistrantsTable() {
  const tbody = document.getElementById('fullRegTableBody');
  if (!tbody) return;

  const searchQuery = document.getElementById('regSearch').value.trim().toLowerCase();
  const deptFilter = document.getElementById('regDeptFilter').value;
  const statusFilter = document.getElementById('regStatusFilter').value;

  // Filter
  const filtered = registrants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery) || r.id.toLowerCase().includes(searchQuery);
    const matchesDept = deptFilter === 'all' || r.department === deptFilter;
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  // Paginate
  const totalRows = filtered.length;
  const totalPages = Math.ceil(totalRows / regRowsPerPage) || 1;
  if (regCurrentPage > totalPages) regCurrentPage = totalPages;

  const startIdx = (regCurrentPage - 1) * regRowsPerPage;
  const endIdx = startIdx + regRowsPerPage;
  const paginated = filtered.slice(startIdx, endIdx);

  tbody.innerHTML = paginated.map((r, idx) => {
    return `
      <tr>
        <td><code>${r.id}</code></td>
        <td><strong>${r.name}</strong></td>
        <td><span class="badge badge-cyan">${r.department}</span></td>
        <td>
          <button class="badge ${r.day1CheckIn ? 'badge-green' : 'badge-purple'}" onclick="toggleCheckIn('${r.id}', 1)" style="border:none; cursor:pointer;">
            ${r.day1CheckIn ? '✅ Present' : '❌ Absent'}
          </button>
        </td>
        <td>
          <button class="badge ${r.day2CheckIn ? 'badge-green' : 'badge-purple'}" onclick="toggleCheckIn('${r.id}', 2)" style="border:none; cursor:pointer;">
            ${r.day2CheckIn ? '✅ Present' : '❌ Absent'}
          </button>
        </td>
        <td><span class="badge ${r.status === 'Confirmed' ? 'badge-green' : 'badge-blue'}">${r.status}</span></td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="deleteRegistrant('${r.id}')" style="padding:4px 10px; border-radius:6px; font-size:11px;">🗑️ Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  if (tbody.innerHTML === '') {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:32px; color:var(--text-muted);">No registrants found matching filters.</td></tr>`;
  }

  // Render pagination controls
  const paginationBar = document.getElementById('regPagination');
  if (paginationBar) {
    paginationBar.innerHTML = `
      <div>Showing ${totalRows === 0 ? 0 : startIdx + 1}–${Math.min(endIdx, totalRows)} of ${totalRows} entries</div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-secondary btn-sm" onclick="changeRegPage(${regCurrentPage - 1})" ${regCurrentPage === 1 ? 'disabled' : ''} style="border-radius:8px;">Prev</button>
        <button class="btn btn-secondary btn-sm" style="border-radius:8px; pointer-events:none; background:rgba(255,255,255,0.06); border-color:var(--cyan); color:var(--cyan);">${regCurrentPage} / ${totalPages}</button>
        <button class="btn btn-secondary btn-sm" onclick="changeRegPage(${regCurrentPage + 1})" ${regCurrentPage === totalPages ? 'disabled' : ''} style="border-radius:8px;">Next</button>
      </div>
    `;
  }
}

window.filterRegistrants = function() {
  regCurrentPage = 1;
  renderRegistrantsTable();
};

window.changeRegPage = function(page) {
  regCurrentPage = page;
  renderRegistrantsTable();
};

window.toggleCheckIn = function(id, day) {
  const student = registrants.find(r => r.id === id);
  if (!student) return;

  const field = day === 1 ? 'day1CheckIn' : 'day2CheckIn';
  student[field] = !student[field];
  
  localStorage.setItem('ait2026_registrants', JSON.stringify(registrants));
  window.showToast(`Updated check-in status for ${student.name}.`, 'success', 2000);
  
  // Log check in/out
  const logTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  activityLogs.unshift({
    id: `log-${Date.now()}`,
    regId: student.id,
    name: student.name,
    day: day,
    time: logTime,
    type: student[field] ? 'checkin' : 'checkout'
  });
  localStorage.setItem('ait2026_activity_logs', JSON.stringify(activityLogs));

  renderRegistrantsTable();
  renderKPIs();
};

window.deleteRegistrant = function(id) {
  if (confirm(`Are you sure you want to remove participant ${id} from roster?`)) {
    registrants = registrants.filter(r => r.id !== id);
    localStorage.setItem('ait2026_registrants', JSON.stringify(registrants));
    window.showToast('Participant removed from roster.', 'info');
    renderRegistrantsTable();
    renderKPIs();
  }
};

// ─── ADD STUDENT MODAL FORM ──────────────────────────────────────
window.openAddStudentModal = function() {
  document.getElementById('addStudentModal').classList.remove('hidden');
};

window.adminAddStudentSubmit = function(e) {
  e.preventDefault();

  const fn = document.getElementById('mFirstName').value.trim();
  const ln = document.getElementById('mLastName').value.trim();
  const regNum = document.getElementById('mRegNumber').value.trim();
  const dept = document.getElementById('mDept').value;
  const year = document.getElementById('mYear').value;
  const email = document.getElementById('mEmail').value.trim();
  const mobile = document.getElementById('mMobile').value.trim();

  // Create registration record
  const newStudent = {
    id: `REG-AIT2026-${Math.floor(4522 + Math.random() * 5000)}`,
    name: `${fn} ${ln}`,
    email: email,
    department: dept,
    year: year,
    mobile: mobile,
    status: 'Confirmed',
    day1CheckIn: false,
    day2CheckIn: false,
    experience: 'beginner',
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'Short', year: 'numeric' })
  };

  registrants.push(newStudent);
  localStorage.setItem('ait2026_registrants', JSON.stringify(registrants));

  window.showToast(`🎉 Roster updated! Registered ${newStudent.name} successfully.`, 'success');
  e.target.reset();
  document.getElementById('addStudentModal').classList.add('hidden');

  renderRegistrantsTable();
  renderKPIs();
};

// ─── ATTENDANCE SCANNER SYSTEM ───────────────────────────────────
function renderAttendancePanel() {
  // Populate Scanner Dropdown
  const select = document.getElementById('scannerStudentSelect');
  if (!select) return;

  select.innerHTML = registrants
    .map(r => `<option value="${r.id}">${r.name} (${r.id}) [${r.department}]</option>`)
    .join('');

  // Update Stats count
  const day1Count = registrants.filter(r => r.day1CheckIn).length;
  const day2Count = registrants.filter(r => r.day2CheckIn).length;

  const d1El = document.getElementById('day1AttCount');
  const d2El = document.getElementById('day2AttCount');
  if (d1El) d1El.textContent = day1Count;
  if (d2El) d2El.textContent = day2Count;

  // Render Log
  const logBox = document.getElementById('activityLog');
  if (logBox) {
    logBox.innerHTML = activityLogs.map(l => {
      const isCheckIn = l.type === 'checkin' || l.type === 'scanner';
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid var(--border-glass); padding:8px 12px; border-radius:8px; font-size:12.5px;">
          <div>
            <strong>${l.name}</strong> 
            <span style="color:var(--text-muted);">(${l.regId})</span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge ${isCheckIn ? 'badge-green' : 'badge-purple'}" style="font-size:10px; padding:2px 6px;">Day ${l.day} ${isCheckIn ? 'IN' : 'OUT'}</span>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">${l.time}</span>
          </div>
        </div>
      `;
    }).join('');

    if (activityLogs.length === 0) {
      logBox.innerHTML = `<div style="text-align:center; padding:16px; color:var(--text-muted); font-size:13px;">No check-in logs yet.</div>`;
    }
  }
}

window.simulateQRScan = async function() {
  const studentId = document.getElementById('scannerStudentSelect').value;
  const day = parseInt(document.querySelector('input[name="scanDay"]:checked').value, 10);
  const student = registrants.find(r => r.id === studentId);

  if (!student) return;

  // Simulate scanning feedback visual delay
  const overlay = document.getElementById('scannerOverlay');
  const msg = overlay?.querySelector('.so-msg');
  const icon = overlay?.querySelector('.so-icon');

  if (overlay) {
    overlay.style.display = 'flex';
    if (msg) msg.textContent = 'SCANNING QR...';
    if (icon) { icon.textContent = '🔳'; icon.style.animation = 'spin 1s infinite linear'; }
  }

  await new Promise(r => setTimeout(r, 1200));

  if (overlay) {
    const field = day === 1 ? 'day1CheckIn' : 'day2CheckIn';
    student[field] = true;
    localStorage.setItem('ait2026_registrants', JSON.stringify(registrants));

    // Append to logs
    const scanTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    activityLogs.unshift({
      id: `log-${Date.now()}`,
      regId: student.id,
      name: student.name,
      day: day,
      time: scanTime,
      type: 'checkin'
    });
    localStorage.setItem('ait2026_activity_logs', JSON.stringify(activityLogs));

    if (msg) msg.textContent = 'CHECK-IN SUCCESS';
    if (icon) { icon.textContent = '✅'; icon.style.animation = ''; }

    window.showToast(`🔊 Scanned: ${student.name} checked in for Day ${day}!`, 'success', 3000);

    setTimeout(() => {
      overlay.style.display = 'none';
      renderAttendancePanel();
    }, 1500);
  }
};

// ─── IDEAS BANK MODERATION ────────────────────────────────────────
function renderIdeasPanel() {
  const tbody = document.getElementById('adminIdeasTableBody');
  if (!tbody) return;

  tbody.innerHTML = ideas.map(idea => {
    return `
      <tr>
        <td><strong>${idea.title}</strong></td>
        <td>${idea.team} <span style="font-size:11px; color:var(--text-muted); display:block;">(${idea.student})</span></td>
        <td><span class="badge badge-cyan">${idea.dept}</span></td>
        <td><span class="badge badge-blue" style="text-transform:capitalize;">${idea.domain}</span></td>
        <td>
          <span class="badge ${idea.status === 'Featured' ? 'badge-green' : idea.status === 'Approved' ? 'badge-blue' : 'badge-purple'}">
            ${idea.status}
          </span>
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-primary btn-sm" onclick="moderateIdea('${idea.id}', 'Approve')" style="padding:4px 8px; font-size:11px;" ${idea.status === 'Approved' ? 'disabled' : ''}>Approve</button>
            <button class="btn btn-cyan btn-sm" onclick="moderateIdea('${idea.id}', 'Feature')" style="padding:4px 8px; font-size:11px;" ${idea.status === 'Featured' ? 'disabled' : ''}>Feature</button>
            <button class="btn btn-secondary btn-sm" onclick="moderateIdea('${idea.id}', 'Reject')" style="padding:4px 8px; font-size:11px;">Reject</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

window.moderateIdea = function(id, action) {
  const idea = ideas.find(i => i.id === id);
  if (!idea) return;

  if (action === 'Reject') {
    if (confirm(`Are you sure you want to reject/remove the idea "${idea.title}"?`)) {
      ideas = ideas.filter(i => i.id !== id);
      window.showToast('Idea submission rejected and removed.', 'info');
    }
  } else {
    idea.status = action;
    window.showToast(`Idea is now marked as ${action}!`, 'success');
  }

  localStorage.setItem('ait2026_ideas', JSON.stringify(ideas));
  renderIdeasPanel();
  renderKPIs();
};

// ─── BLOCKCHAIN SVG CERTIFICATE GENERATOR ───────────────────────
function generateCertificateSVG(student) {
  // Mock secure blockchain signature hash
  const certHash = '0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
  const issueDate = '05 JUNE 2026';

  // SVG Certificate Template with Cyber-Aesthetics, RGU logo inside
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550" width="100%" height="100%">
      <!-- Background Gradient -->
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#020718" />
          <stop offset="50%" stop-color="#050e28" />
          <stop offset="100%" stop-color="#01040d" />
        </linearGradient>
        <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7B2FF7" />
          <stop offset="50%" stop-color="#00D4FF" />
          <stop offset="100%" stop-color="#1F6FEB" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <!-- Frame -->
      <rect x="10" y="10" width="780" height="530" rx="16" fill="url(#bgGrad)" stroke="url(#borderGrad)" stroke-width="4" />
      <rect x="22" y="22" width="756" height="506" rx="12" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1.5" />
      
      <!-- Tech Grid Lines Overlay -->
      <line x1="22" y1="90" x2="778" y2="90" stroke="rgba(0,212,255,0.12)" stroke-width="1" />
      <line x1="22" y1="460" x2="778" y2="460" stroke="rgba(0,212,255,0.12)" stroke-width="1" />
      <line x1="120" y1="22" x2="120" y2="528" stroke="rgba(123,47,247,0.08)" stroke-width="1" />
      <line x1="680" y1="22" x2="680" y2="528" stroke="rgba(123,47,247,0.08)" stroke-width="1" />

      <!-- Corner tech accents -->
      <rect x="25" y="25" width="20" height="20" fill="none" stroke="var(--cyan)" stroke-width="2" />
      <rect x="755" y="25" width="20" height="20" fill="none" stroke="var(--cyan)" stroke-width="2" />
      <rect x="25" y="505" width="20" height="20" fill="none" stroke="var(--cyan)" stroke-width="2" />
      <rect x="755" y="505" width="20" height="20" fill="none" stroke="var(--cyan)" stroke-width="2" />

      <!-- embedded RGU logo image -->
      <image href="Picture/rgu logo ok 002.jpg" x="370" y="44" width="60" height="60" rx="8" />

      <!-- Certificate Header -->
      <text x="400" y="140" font-family="'Space Grotesk', Outfit, sans-serif" font-size="12" font-weight="700" fill="#00D4FF" letter-spacing="3" text-anchor="middle">RATHINAM GLOBAL UNIVERSITY</text>
      <text x="400" y="160" font-family="'Space Grotesk', Outfit, sans-serif" font-size="9" font-weight="500" fill="#8899bb" letter-spacing="1" text-anchor="middle">School of Quantum Science, Computing &amp; AI</text>
      <text x="400" y="210" font-family="Outfit, Inter, sans-serif" font-size="28" font-weight="900" fill="#ffffff" letter-spacing="2" text-anchor="middle" filter="url(#glow)">CERTIFICATE OF ACHIEVEMENT</text>
      
      <text x="400" y="250" font-family="Outfit, Inter, sans-serif" font-size="13" fill="#8899bb" text-anchor="middle">This is to certify that</text>
      
      <!-- Student Name -->
      <text x="400" y="295" font-family="Outfit, Inter, sans-serif" font-size="26" font-weight="800" fill="#00D4FF" text-anchor="middle" filter="url(#glow)">${student.name}</text>
      
      <text x="400" y="330" font-family="Outfit, Inter, sans-serif" font-size="12" fill="#8899bb" text-anchor="middle">
        Register No: <tspan fill="#ffffff">${student.id}</tspan> of the Department of <tspan fill="#ffffff">${student.department}</tspan>
      </text>
      <text x="400" y="352" font-family="Outfit, Inter, sans-serif" font-size="12.5" fill="#c8d6f0" text-anchor="middle">
        has successfully participated in and completed all modules of the
      </text>
      
      <!-- Event Name -->
      <text x="400" y="388" font-family="Outfit, Inter, sans-serif" font-size="20" font-weight="900" fill="url(#borderGrad)" letter-spacing="1.5" text-anchor="middle">AI TIRUVIZHA 2026</text>
      <text x="400" y="410" font-family="Outfit, Inter, sans-serif" font-size="11" fill="#8899bb" text-anchor="middle">
        A 2-Day AI Innovation Festival organized on 04 &amp; 05 June 2026 at Rathinam Campus.
      </text>

      <!-- Signature Line left -->
      <line x1="180" y1="480" x2="320" y2="480" stroke="rgba(255,255,255,0.15)" stroke-width="1" />
      <text x="250" y="495" font-family="Outfit, Inter, sans-serif" font-size="10.5" fill="#ffffff" font-weight="700" text-anchor="middle">Dr. R. Sivakumar</text>
      <text x="250" y="510" font-family="Outfit, Inter, sans-serif" font-size="9" fill="#8899bb" text-anchor="middle">Event Director, RGU</text>

      <!-- Signature Line right -->
      <line x1="480" y1="480" x2="620" y2="480" stroke="rgba(255,255,255,0.15)" stroke-width="1" />
      <text x="550" y="495" font-family="Outfit, Inter, sans-serif" font-size="10.5" fill="#ffffff" font-weight="700" text-anchor="middle">Vice Chancellor</text>
      <text x="550" y="510" font-family="Outfit, Inter, sans-serif" font-size="9" fill="#8899bb" text-anchor="middle">Rathinam Global University</text>

      <!-- Secure Verification Badge -->
      <g transform="translate(48, 435)">
        <rect x="0" y="0" width="60" height="60" rx="6" fill="#000" stroke="rgba(0,212,255,0.2)" stroke-width="1" />
        <!-- Mock QR barcode line art -->
        <path d="M5,5 h15 v5 h-10 v10 h-5 z M55,5 h-15 v5 h10 v10 h5 z M5,55 h15 v-5 h-10 v-10 h-5 z M55,55 h-15 v-5 h10 v-10 h5 z" fill="#00D4FF"/>
        <rect x="15" y="15" width="8" height="8" fill="#00D4FF" />
        <rect x="37" y="15" width="8" height="8" fill="#00D4FF" />
        <rect x="15" y="37" width="8" height="8" fill="#00D4FF" />
        <rect x="30" y="30" width="5" height="5" fill="#00D4FF" />
      </g>
      <text x="120" y="468" font-family="Outfit, Inter, sans-serif" font-size="9.5" fill="#00c864" font-weight="700" letter-spacing="1">✓ VERIFIED ACHIEVEMENT</text>
      <text x="120" y="482" font-family="var(--font-mono)" font-size="7.5" fill="#8899bb">VERIFICATION BLOCKHASH:</text>
      <text x="120" y="492" font-family="var(--font-mono)" font-size="7.5" fill="#00D4FF">${certHash}</text>

    </svg>
  `;
}

function renderCertificatesPanel() {
  const tbody = document.getElementById('adminCertTableBody');
  if (!tbody) return;

  tbody.innerHTML = registrants.map(r => {
    const eligible = r.day1CheckIn && r.day2CheckIn;
    return `
      <tr>
        <td><code>${r.id}</code></td>
        <td><strong>${r.name}</strong></td>
        <td><span class="badge badge-cyan">${r.department}</span></td>
        <td><span class="badge ${r.day1CheckIn ? 'badge-green' : 'badge-purple'}">${r.day1CheckIn ? 'Present' : 'Absent'}</span></td>
        <td><span class="badge ${r.day2CheckIn ? 'badge-green' : 'badge-purple'}">${r.day2CheckIn ? 'Present' : 'Absent'}</span></td>
        <td>
          <span class="badge ${eligible ? 'badge-green' : 'badge-purple'}">
            ${eligible ? '🎓 Eligible' : '🔒 Locked'}
          </span>
        </td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="openCertPreview('${r.id}')" style="padding:4px 10px; border-radius:8px; font-size:11px;" ${eligible ? '' : 'disabled'}>
            👁️ Preview E-Pass
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

window.openCertPreview = function(studentId) {
  const student = registrants.find(r => r.id === studentId);
  if (!student) return;

  const container = document.getElementById('certSvgContainer');
  if (container) {
    container.innerHTML = generateCertificateSVG(student);
  }
  document.getElementById('certPreviewModal').classList.remove('hidden');
};

window.printCertificate = function() {
  // Simple print handler
  const printContent = document.getElementById('certSvgContainer').innerHTML;
  const originalContent = document.body.innerHTML;

  document.body.innerHTML = `
    <div style="width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; background:#000; margin:0; padding:0;">
      ${printContent}
    </div>
  `;
  window.print();
  
  // Reload page to restore original layout safely
  window.location.reload();
};

// ─── VISUAL REPORTS & SVG CHARTS ──────────────────────────────────
function renderReportsPanel() {
  const total = registrants.length || 1;
  const beg = registrants.filter(r => r.experience === 'beginner').length;
  const inter = registrants.filter(r => r.experience === 'intermediate').length;
  const adv = registrants.filter(r => r.experience === 'advanced').length;

  const begPct = Math.round(beg / total * 100);
  const interPct = Math.round(inter / total * 100);
  const advPct = Math.round(adv / total * 100);

  // Set Bar heights
  const barBeg = document.getElementById('expBarBeg');
  const barInt = document.getElementById('expBarInt');
  const barAdv = document.getElementById('expBarAdv');

  if (barBeg) { barBeg.style.height = `${begPct}%`; document.getElementById('expBarBegVal').textContent = `${begPct}%`; }
  if (barInt) { barInt.style.height = `${interPct}%`; document.getElementById('expBarIntVal').textContent = `${interPct}%`; }
  if (barAdv) { barAdv.style.height = `${advPct}%`; document.getElementById('expBarAdvVal').textContent = `${advPct}%`; }

  // Set Check-In Rate Circle
  const day1Present = registrants.filter(r => r.day1CheckIn).length;
  const day2Present = registrants.filter(r => r.day2CheckIn).length;
  const presentBoth = registrants.filter(r => r.day1CheckIn && r.day2CheckIn).length;

  const attRate = Math.round(presentBoth / total * 100);
  const offset = 314 - (314 * attRate / 100);

  const circle = document.getElementById('reportAttCircle');
  const pctText = document.getElementById('reportAttPct');
  if (circle) circle.setAttribute('stroke-dashoffset', offset);
  if (pctText) pctText.textContent = `${attRate}%`;
}

// ─── STUDENT VIEW SPECIFIC ACTIONS ────────────────────────────────
window.viewStudentCertificate = function() {
  const session = window.Storage.get('dash_session');
  if (!session || session.role !== 'student') return;

  openCertPreview(session.regId);
};

// Check student eligibility for unlocking cert download
function checkStudentCertificateEligibility() {
  const session = window.Storage.get('dash_session');
  if (!session || session.role !== 'student') return;

  const student = registrants.find(r => r.id === session.regId);
  const eligible = student && student.day1CheckIn && student.day2CheckIn;

  const certCard = document.getElementById('studentCertCard');
  const lockedCard = document.getElementById('studentCertLockedCard');
  const studentAttendedKPI = document.querySelector('#studentDashboard .std-kpi:nth-child(3) .sk-num');
  const studentCertsKPI = document.querySelector('#studentDashboard .std-kpi:nth-child(4) .sk-num');

  // Update check-ins KPI
  let sessionsCount = 0;
  if (student) {
    if (student.day1CheckIn) sessionsCount++;
    if (student.day2CheckIn) sessionsCount++;
  }

  if (studentAttendedKPI) studentAttendedKPI.textContent = sessionsCount;

  if (eligible) {
    if (certCard) certCard.style.display = 'block';
    if (lockedCard) lockedCard.style.display = 'none';
    if (studentCertsKPI) studentCertsKPI.textContent = '1';
  } else {
    if (certCard) certCard.style.display = 'none';
    if (lockedCard) lockedCard.style.display = 'block';
    if (studentCertsKPI) studentCertsKPI.textContent = '0';
  }
}

// ─── LOAD VIEWS VISIBILITY SWAPS ──────────────────────────────────
function loadDashboardView() {
  const session = window.Storage.get('dash_session');
  const loginScreen = document.getElementById('dashboardLogin');
  const adminPanel = document.getElementById('adminDashboard');
  const studentPanel = document.getElementById('studentDashboard');

  loginScreen?.classList.add('hidden');
  adminPanel?.classList.add('hidden');
  studentPanel?.classList.add('hidden');

  if (session) {
    if (session.role === 'admin' && adminPanel) {
      adminPanel.classList.remove('hidden');
      
      // Default load overview
      switchDashSection('overviewSec', document.querySelector('.ds-nav .ds-link:first-child'));
    } else if (session.role === 'student' && studentPanel) {
      studentPanel.classList.remove('hidden');
      
      const stdpName = studentPanel.querySelector('.stdp-name');
      const stdpId = studentPanel.querySelector('.stdp-id');
      const avatarLabel = studentPanel.querySelector('.stdp-avatar');

      if (stdpName) stdpName.textContent = session.name;
      if (stdpId) stdpId.textContent = session.regId;
      if (avatarLabel && session.name) avatarLabel.textContent = session.name.charAt(0);

      checkStudentCertificateEligibility();
    }
  } else {
    loginScreen?.classList.remove('hidden');
  }
}

// ─── EXPORT DATA AS CSV ───────────────────────────────────────────
window.exportData = function() {
  const headers = ['Reg ID', 'Name', 'Email', 'Department', 'Year', 'Mobile', 'Status', 'Day 1 Check-In', 'Day 2 Check-In', 'Experience', 'Registered'];
  const rows = registrants.map(r => [
    r.id, r.name, r.email, r.department, r.year, r.mobile,
    r.status, r.day1CheckIn ? 'Yes' : 'No', r.day2CheckIn ? 'Yes' : 'No',
    r.experience, r.date
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `AI-Tiruvizha-2026-Registrants-${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  window.showToast('📥 Registrant roster exported as CSV!', 'success', 3000);
};

// ─── LIVE DASHBOARD CLOCK ─────────────────────────────────────────
function startDashClock() {
  const dateEl = document.querySelector('.dash-date');
  if (!dateEl) return;

  function tick() {
    const now = new Date();
    const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const time = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const date = now.toLocaleDateString('en-IN', opts);
    dateEl.textContent = `AI Tiruvizha 2026 · ${date} · ${time}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ─── INITIALIZE ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initDatabase();
  loadDashboardView();
  startDashClock();
});
