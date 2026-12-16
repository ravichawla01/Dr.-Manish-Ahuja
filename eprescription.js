/* ============================================================
   DR. MANISH AHUJA – E-PRESCRIPTION SOFTWARE ENGINE
   - Mobile Number as UHID with Returning Patient Auto-Fill
   - Past Medical Illness/History & Present Medical History
   - Without Letterhead (Manual Pre-Printed Pad) & With Letterhead Modes
   - Full Records Printing, Saved Rx Database & Backup/Restore
   ============================================================ */
(function (global) {
  'use strict';

  const RX_STORAGE_KEY = 'drAhujaPrescriptions';
  const PATIENT_UHID_KEY = 'drAhujaPatientsByUHID';
  const RX_SETTINGS_KEY = 'drAhujaRxSettings';
  const APPT_STORAGE_KEY = 'drAhujaAppointments';
  const RX_AUTH_SESSION_KEY = 'drAhujaRxAuth';
  const RX_CREDS = { user: 'manishahujaep', pass: 'Manish@2001' };

  let _rxSessionAuth = false;
  function isRxAuthenticated() {
    if (_rxSessionAuth) return true;
    try {
      return sessionStorage.getItem(RX_AUTH_SESSION_KEY) === '1';
    } catch (e) {
      return false;
    }
  }
  function setRxAuthenticated(val) {
    _rxSessionAuth = !!val;
    try {
      if (val) sessionStorage.setItem(RX_AUTH_SESSION_KEY, '1');
      else sessionStorage.removeItem(RX_AUTH_SESSION_KEY);
    } catch (e) {}
  }

  const CLINIC2_DEFAULT_NAME = 'Ahuja Diagnostic Centre & Kidney Care Clinic';

  const UROLOGY_MEDS = [
    'Tamsulosin 0.4 mg',
    'Silodosin 8 mg',
    'Alfuzosin 10 mg',
    'Dutasteride 0.5 mg',
    'Finasteride 5 mg',
    'Mirabegron 25 mg',
    'Mirabegron 50 mg',
    'Solifenacin 5 mg',
    'Tolterodine 2 mg',
    'Nitrofurantoin 100 mg',
    'Cefixime 200 mg',
    'Ciprofloxacin 500 mg',
    'Levofloxacin 500 mg',
    'Ofloxacin 200 mg',
    'Amoxycillin + Clavulanate 625 mg',
    'Potassium Magnesium Citrate',
    'Disodium Hydrogen Citrate',
    'Drotaverine 80 mg + Aceclofenac 100 mg',
    'Aceclofenac 100 mg + Paracetamol 325 mg',
    'Paracetamol 650 mg',
    'Pantoprazole 40 mg',
    'Tadalafil 5 mg',
    'Sildenafil 50 mg',
    'Lactulose 15 ml'
  ];

  const PAST_ILLNESS_CHIPS = [
    'DM (Diabetes)',
    'HTN (Hypertension)',
    'CAD / Heart Disease',
    'CKD / Renal Disease',
    'Kidney Stone H/O',
    'BPH',
    'Hypothyroid',
    'Asthma / COPD',
    'Prior Surgery',
    'On Blood Thinners'
  ];

  const INVESTIGATION_CHIPS = [
    'USG KUB + PVR',
    'Uroflowmetry',
    'Urine R/M',
    'Urine C/S',
    'S. Creatinine / RFT',
    'Serum PSA',
    'NCCT KUB',
    'CBC',
    'HbA1c / FBS',
    'CT Urography',
    'Semen Analysis'
  ];

  const PRESETS = {
    stone: {
      diagnosis: 'Renal / Ureteric Calculus',
      complaints: 'Flank pain, dysuria',
      presentHistory: 'Acute/intermittent flank pain radiating to groin with burning micturition.',
      meds: [
        { type: 'Cap.', name: 'Tamsulosin 0.4 mg', dose: '0-0-1', timing: 'After Dinner', duration: '14 Days', note: 'Medical expulsive therapy' },
        { type: 'Tab.', name: 'Drotaverine 80 mg + Aceclofenac 100 mg', dose: '1-0-1', timing: 'After Meals', duration: '5 Days', note: 'For pain / colic (SOS after 5 days)' },
        { type: 'Syp.', name: 'Potassium Magnesium Citrate', dose: '15 ml BD', timing: 'With 1 glass water', duration: '15 Days', note: 'Dilute in water' },
        { type: 'Tab.', name: 'Pantoprazole 40 mg', dose: '1-0-0', timing: 'Before Breakfast', duration: '5 Days', note: '' }
      ],
      tests: ['USG KUB + PVR', 'NCCT KUB', 'Urine R/M', 'S. Creatinine / RFT'],
      advice: 'Drink 3–3.5 litres of water daily. Avoid excess salt, spinach, nuts, and cola drinks. Report immediately if high fever or severe pain occurs.',
      followup: 'After 14 days with USG/NCCT KUB report'
    },
    bph: {
      diagnosis: 'Benign Prostatic Hyperplasia (BPH) / LUTS',
      complaints: 'Weak urinary stream, nocturia, frequency, incomplete voiding',
      presentHistory: 'Progressive lower urinary tract symptoms with straining and nocturnal frequency.',
      meds: [
        { type: 'Cap.', name: 'Tamsulosin 0.4 mg', dose: '0-0-1', timing: 'After Dinner', duration: '30 Days', note: 'Take 30 mins after dinner' },
        { type: 'Tab.', name: 'Mirabegron 25 mg', dose: '1-0-0', timing: 'After Breakfast', duration: '30 Days', note: 'For urgency/frequency if needed' }
      ],
      tests: ['USG KUB + PVR', 'Uroflowmetry', 'Serum PSA', 'Urine R/M'],
      advice: 'Practice double voiding. Reduce fluid intake 2 hours before bedtime. Limit tea, coffee, and alcohol in the evening.',
      followup: 'After 1 month with Uroflowmetry & PSA'
    },
    uti: {
      diagnosis: 'Urinary Tract Infection (UTI)',
      complaints: 'Burning micturition, increased frequency, urgency',
      presentHistory: 'Dysuria with increased urinary frequency and suprapubic discomfort.',
      meds: [
        { type: 'Cap.', name: 'Nitrofurantoin 100 mg', dose: '1-0-1', timing: 'After Meals', duration: '7 Days', note: 'Complete full course' },
        { type: 'Syp.', name: 'Disodium Hydrogen Citrate', dose: '10 ml TDS', timing: 'With water', duration: '7 Days', note: 'Dilute in 1 glass water' },
        { type: 'Tab.', name: 'Paracetamol 650 mg', dose: 'SOS', timing: 'After Meals', duration: '3 Days', note: 'For fever or discomfort' }
      ],
      tests: ['Urine R/M', 'Urine C/S', 'USG KUB + PVR'],
      advice: 'Maintain good hydration (2.5–3L water/day). Do not hold urine for long durations. Review with Urine Culture report.',
      followup: 'After 5 days with Urine C/S report'
    },
    postop: {
      diagnosis: 'Post-Operative Urological Care',
      complaints: 'Routine post-operative recovery review',
      presentHistory: 'Post-operative follow-up; vitals stable, tolerating oral intake.',
      meds: [
        { type: 'Tab.', name: 'Cefixime 200 mg', dose: '1-0-1', timing: 'After Meals', duration: '5 Days', note: '' },
        { type: 'Tab.', name: 'Aceclofenac 100 mg + Paracetamol 325 mg', dose: '1-0-1', timing: 'After Meals', duration: '5 Days', note: '' },
        { type: 'Tab.', name: 'Pantoprazole 40 mg', dose: '1-0-0', timing: 'Before Breakfast', duration: '5 Days', note: '' },
        { type: 'Syp.', name: 'Lactulose 15 ml', dose: '0-0-1', timing: 'At Bedtime', duration: '7 Days', note: 'Avoid straining' }
      ],
      tests: ['CBC', 'S. Creatinine / RFT'],
      advice: 'Keep dressing clean and dry. Avoid heavy lifting (>5 kg) for 3 weeks. Adequate hydration. Contact clinic immediately for fever >101°F, heavy hematuria, or severe pain.',
      followup: 'After 7 days for suture/review check'
    },
    andrology: {
      diagnosis: 'Andrology / Male Sexual Health Evaluation',
      complaints: 'Consult for male reproductive / sexual health',
      presentHistory: 'Evaluation of male reproductive / erectile health.',
      meds: [
        { type: 'Tab.', name: 'Tadalafil 5 mg', dose: '0-0-1', timing: 'At Bedtime', duration: '30 Days', note: 'Avoid if on nitrates' }
      ],
      tests: ['HbA1c / FBS', 'Semen Analysis'],
      advice: 'Regular brisk exercise (30–40 min/day), adequate sleep, smoking cessation, and weight management.',
      followup: 'After 3 weeks with lab reports'
    }
  };

  let state = {
    mountEl: null,
    standalone: false,
    clinicKey: 'max',
    letterheadMode: 'none', // 'none' = manual pre-printed letterhead (default), 'full' = digital letterhead
    letterheadTopMm: 40,
    includePastRecords: true,
    rxId: '',
    uhid: '',
    date: '',
    visitType: 'OPD',
    patientName: '',
    age: '',
    gender: 'Male',
    phone: '',
    city: '',
    bp: '',
    pulse: '',
    temp: '',
    weight: '',
    spo2: '',
    allergies: '',
    complaints: '',
    presentHistory: '',
    pastHistory: '',
    diagnosis: '',
    meds: [createEmptyMed()],
    tests: [],
    advice: '',
    followup: 'After 7 days',
    _lastLookupUhid: ''
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(RX_SETTINGS_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.letterheadMode === 'none' || s.letterheadMode === 'full') state.letterheadMode = s.letterheadMode;
        if (typeof s.letterheadTopMm === 'number' && s.letterheadTopMm >= 0) state.letterheadTopMm = s.letterheadTopMm;
      }
    } catch (e) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(RX_SETTINGS_KEY, JSON.stringify({
        letterheadMode: state.letterheadMode,
        letterheadTopMm: state.letterheadTopMm
      }));
    } catch (e) {}
  }

  function createEmptyMed() {
    return { type: 'Tab.', name: '', dose: '1-0-1', timing: 'After Meals', duration: '5 Days', note: '' };
  }

  function todayFormatted() {
    return new Date().toISOString().split('T')[0];
  }

  function normalizeUhidFromPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return '';
    return digits.length > 10 ? digits.slice(-10) : digits;
  }

  function generateRxId() {
    const saved = loadSavedList();
    const num = String(saved.length + 1).padStart(3, '0');
    const y = new Date().getFullYear();
    return `RX-${y}-${num}`;
  }

  function notify(msg, type) {
    if (typeof global.toast === 'function') {
      global.toast(msg, type || 'success');
      return;
    }
    let container = document.getElementById('rxToastFallback');
    if (!container) {
      container = document.createElement('div');
      container.id = 'rxToastFallback';
      container.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.style.cssText = 'background:#0c1a2e;color:#fff;padding:10px 18px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.25);';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function esc(str) {
    if (str === undefined || str === null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSiteContact() {
    let data = null;
    try {
      const raw = localStorage.getItem('drAhujaSiteData');
      if (raw) data = JSON.parse(raw);
    } catch (e) {}
    const fileData = global.DR_AHUJA_DATA || {};
    const c = (data && data.contact) || fileData.contact || {};
    const defC = fileData.contact || {};
    const about = (data && data.about) || fileData.about || {};
    let c2Name = c.clinic2Name || defC.clinic2Name || CLINIC2_DEFAULT_NAME;
    if (c2Name === 'Ahuja Diagnostic Centre') c2Name = CLINIC2_DEFAULT_NAME;
    let c2Addr = c.clinic2Addr || defC.clinic2Addr || 'SCO 9, Opposite Gulmohar Complex, NH21 (Near Auston Gym), Desumajra, Sector 126, Kharar, Punjab 140301';
    if (c2Addr.includes('Sector 123')) c2Addr = c2Addr.replace(/Sector 123/g, 'Sector 126');
    return {
      doctorName: about.doctorName || 'Dr. Manish Ahuja',
      doctorCreds: 'MBBS, MS, MCh',
      doctorTitle: 'Director Urology & Robotic Surgery',
      doctorRegNo: 'Reg. No. PMC 30820',
      maxName: c.hospital || defC.hospital || 'Max Superspecialty Hospital, Mohali',
      maxAddr: [c.addr1 || defC.addr1 || 'Phase 6', c.addr2 || defC.addr2 || 'Mohali – 160055'].filter(Boolean).join(', '),
      maxPhone: c.phone1 || defC.phone1 || '0172-5212000',
      maxWa: c.phone2 || defC.phone2 || '+91 78149 59215',
      clinic2Name: c2Name,
      clinic2Addr: c2Addr,
      clinic2Phone: c.clinic2Phone || defC.clinic2Phone || '9056177788',
      email: c.email || defC.email || 'contact@drmanishahuja.com'
    };
  }

  function getAppointments() {
    try {
      const raw = localStorage.getItem(APPT_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function loadSavedList() {
    try {
      const raw = localStorage.getItem(RX_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveList(list) {
    try {
      localStorage.setItem(RX_STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      notify('⚠️ Browser storage full — cannot save prescription.', 'error');
      return false;
    }
  }

  function loadPatientRegistry() {
    try {
      const raw = localStorage.getItem(PATIENT_UHID_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function savePatientRegistry(reg) {
    try {
      localStorage.setItem(PATIENT_UHID_KEY, JSON.stringify(reg));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getPastVisitsForUhid(uhid, excludeRxId) {
    const cleanUhid = normalizeUhidFromPhone(uhid) || String(uhid || '').trim();
    if (!cleanUhid) return [];
    return loadSavedList().filter(r => {
      if (excludeRxId && r.rxId === excludeRxId) return false;
      const rUhid = r.uhid || normalizeUhidFromPhone(r.phone);
      return rUhid === cleanUhid || normalizeUhidFromPhone(r.phone) === cleanUhid;
    });
  }

  function lookupPatientByUhidOrPhone(inputVal, quiet) {
    const key = normalizeUhidFromPhone(inputVal) || String(inputVal || '').trim();
    if (!key || key.length < 6) return null;

    const reg = loadPatientRegistry();
    let profile = reg[key] || null;
    const pastVisits = getPastVisitsForUhid(key, state.rxId);

    if (!profile && pastVisits.length > 0) {
      const latest = pastVisits[pastVisits.length - 1];
      profile = {
        uhid: key,
        patientName: latest.patientName || '',
        age: latest.age || '',
        gender: latest.gender || 'Male',
        phone: latest.phone || inputVal,
        city: latest.city || '',
        allergies: latest.allergies || '',
        pastHistory: latest.pastHistory || ''
      };
    }

    if (!profile) return null;

    state.uhid = key;
    if (profile.patientName) state.patientName = profile.patientName;
    if (profile.age) state.age = profile.age;
    if (profile.gender) state.gender = profile.gender;
    if (profile.phone && !state.phone) state.phone = profile.phone;
    if (profile.city) state.city = profile.city;
    if (profile.allergies) state.allergies = profile.allergies;
    if (profile.pastHistory) state.pastHistory = profile.pastHistory;
    if (pastVisits.length > 0 && state.visitType === 'OPD') {
      state.visitType = 'Follow-up';
    }
    state._lastLookupUhid = key;

    if (!quiet) {
      notify(`📋 Loaded returning patient ${state.patientName} (UHID: ${key}) · ${pastVisits.length} past visit(s)`, 'success');
    }
    return { profile, pastVisits };
  }

  function resetState() {
    state.clinicKey = state.clinicKey || 'max';
    state.rxId = generateRxId();
    state.uhid = '';
    state.date = todayFormatted();
    state.visitType = 'OPD';
    state.patientName = '';
    state.age = '';
    state.gender = 'Male';
    state.phone = '';
    state.city = '';
    state.bp = '';
    state.pulse = '';
    state.temp = '';
    state.weight = '';
    state.spo2 = '';
    state.allergies = '';
    state.complaints = '';
    state.presentHistory = '';
    state.pastHistory = '';
    state.diagnosis = '';
    state.meds = [createEmptyMed()];
    state.tests = [];
    state.advice = '';
    state.followup = 'After 7 days';
    state._lastLookupUhid = '';
  }

  function renderLockScreen() {
    if (!state.mountEl) return;
    const info = getSiteContact();
    state.mountEl.innerHTML = `
      <div class="rx-lock-wrap" id="rxLockScreen">
        <form class="rx-lock-card" id="rxLockForm" autocomplete="on">
          <div class="rx-lock-badge">℞</div>
          <h2 class="rx-lock-title">E-Prescription Login</h2>
          <p class="rx-lock-sub">${esc(info.doctorName)} · ${esc(info.doctorRegNo)}</p>
          <div class="rx-lock-field">
            <label for="rxLoginUser">User ID</label>
            <input type="text" id="rxLoginUser" name="username" autocomplete="username" placeholder="Enter E-Prescription user ID" required/>
          </div>
          <div class="rx-lock-field">
            <label for="rxLoginPass">Password</label>
            <div class="rx-lock-pass-wrap">
              <input type="password" id="rxLoginPass" name="password" autocomplete="current-password" placeholder="Enter password" required/>
              <button type="button" class="rx-lock-eye" id="rxEyeBtn" aria-label="Toggle password visibility">👁️</button>
            </div>
          </div>
          <div class="rx-lock-error" id="rxLoginError"></div>
          <button type="submit" class="rx-lock-btn" id="rxLoginSubmit">🔓 Unlock E-Prescription</button>
        </form>
      </div>
    `;
    const form = document.getElementById('rxLockForm');
    const userEl = document.getElementById('rxLoginUser');
    const passEl = document.getElementById('rxLoginPass');
    const errEl = document.getElementById('rxLoginError');
    const eyeBtn = document.getElementById('rxEyeBtn');
    if (eyeBtn && passEl) {
      eyeBtn.onclick = () => {
        passEl.type = passEl.type === 'password' ? 'text' : 'password';
      };
    }
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        const u = userEl ? userEl.value.trim() : '';
        const p = passEl ? passEl.value : '';
        if (u === RX_CREDS.user && p === RX_CREDS.pass) {
          setRxAuthenticated(true);
          renderFull();
          notify('🔓 E-Prescription unlocked!', 'success');
        } else {
          if (errEl) errEl.textContent = '❌ Invalid User ID or password';
          if (passEl) {
            passEl.value = '';
            passEl.focus();
          }
          notify('❌ Invalid E-Prescription credentials', 'error');
        }
      };
    }
    if (userEl) userEl.focus();
  }

  function renderFull() {
    if (!state.mountEl) return;
    if (!isRxAuthenticated()) {
      renderLockScreen();
      return;
    }
    const info = getSiteContact();
    const appts = getAppointments();
    const savedRx = loadSavedList();
    const reg = loadPatientRegistry();
    const regPatients = Object.values(reg);
    let logoSrc = 'logo_final.png';
    try { logoSrc = localStorage.getItem('drAhujaLogo') || 'logo_final.png'; } catch (e) {}

    const activeUhid = state.uhid || normalizeUhidFromPhone(state.phone);
    const pastVisits = getPastVisitsForUhid(activeUhid, state.rxId);
    const lastVisit = pastVisits.length > 0 ? pastVisits[pastVisits.length - 1] : null;

    state.mountEl.innerHTML = `
      <div class="rx-app">
        <!-- Toolbar -->
        <div class="rx-toolbar">
          <div class="rx-tb-left">
            <div class="rx-logo-badge">℞</div>
            <div class="rx-tb-title">
              <h2>E-Prescription Software</h2>
              <p>${esc(info.doctorName)} · ${esc(info.doctorCreds)} · ${esc(info.doctorTitle)} · ${esc(info.doctorRegNo)}</p>
            </div>
          </div>
          <div class="rx-tb-actions">
            <button type="button" class="rx-btn rx-btn-ghost" id="rxNewBtn">🆕 New Rx</button>
            <button type="button" class="rx-btn rx-btn-primary" id="rxSaveBtn">💾 Save Rx</button>
            <button type="button" class="rx-btn rx-btn-success" id="rxPrintBtn">🖨️ Print / Save PDF</button>
            <button type="button" class="rx-btn rx-btn-wa" id="rxWaBtn">💬 Send WhatsApp</button>
            ${!state.standalone ? `<a class="rx-btn rx-btn-ghost" href="eprescription.html" target="_blank">↗️ Full Screen Tab</a>` : ''}
            <button type="button" class="rx-btn rx-btn-ghost" id="rxLockBtn" title="Lock E-Prescription">🔒 Lock</button>
          </div>
        </div>

        <div class="rx-workspace">
          <!-- LEFT: EDITOR -->
          <div class="rx-editor-pane">

            <!-- Clinic, Letterhead Mode & Import -->
            <div class="rx-card">
              <div class="rx-card-head">
                <div class="rx-card-title">🏥 Clinic, Letterhead Mode &amp; Lookup</div>
                <span style="font-size:11px;font-weight:700;color:#0ea5e9;" id="rxIdBadge">${esc(state.rxId)}</span>
              </div>

              <!-- Print Mode Switch: Without Letterhead (Manual Pad) vs With Letterhead -->
              <div class="rx-lh-bar">
                <div class="rx-lh-toggle">
                  <button type="button" class="rx-lh-opt ${state.letterheadMode === 'none' ? 'active' : ''}" data-lh="none">📄 Without Letterhead (Manual Pad)</button>
                  <button type="button" class="rx-lh-opt ${state.letterheadMode === 'full' ? 'active' : ''}" data-lh="full">🏥 With Letterhead</button>
                </div>
                ${state.letterheadMode === 'none' ? `
                <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;color:#475569;">
                  <label for="rxTopMm" style="font-weight:700;">Top Space:</label>
                  <input type="number" id="rxTopMm" min="0" max="90" value="${state.letterheadTopMm}" style="width:62px;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;"/>
                  <span>mm</span>
                </div>` : ''}
              </div>

              <div class="rx-clinic-pills" style="margin-bottom:10px;">
                <button type="button" class="rx-clinic-pill ${state.clinicKey === 'max' ? 'active' : ''}" data-clinic="max">
                  <strong>🏥 ${esc(info.maxName)}</strong>
                  <span>${esc(info.maxPhone)}</span>
                </button>
                <button type="button" class="rx-clinic-pill ${state.clinicKey === 'clinic2' ? 'active' : ''}" data-clinic="clinic2">
                  <strong>🩺 ${esc(info.clinic2Name)}</strong>
                  <span>Kharar · Mob: ${esc(info.clinic2Phone)}</span>
                </button>
              </div>

              <div class="rx-grid-2" style="margin-bottom:10px;">
                <div class="rx-field">
                  <label>Returning Patient (UHID / Mobile)</label>
                  <select id="rxPatientImport">
                    <option value="">— Select Saved Patient (${regPatients.length}) —</option>
                    ${regPatients.map(p => `<option value="${esc(p.uhid)}">${esc(p.uhid)} – ${esc(p.patientName)} (${p.visitCount || 1} visit)</option>`).join('')}
                  </select>
                </div>
                <div class="rx-field">
                  <label>Import Booked Appointment</label>
                  <select id="rxApptImport">
                    <option value="">— Select Appointment (${appts.length}) —</option>
                    ${appts.map((a, idx) => `<option value="${idx}">${esc(a.name)} (${esc(a.phone)}) – ${esc(a.concern)}</option>`).reverse().join('')}
                  </select>
                </div>
              </div>

              <div class="rx-grid-3">
                <div class="rx-field">
                  <label>UHID (Mobile No.)</label>
                  <input type="text" id="rxUhid" value="${esc(activeUhid)}" placeholder="Auto from mobile"/>
                </div>
                <div class="rx-field">
                  <label>Visit Type</label>
                  <select id="rxVisitType">
                    <option value="OPD" ${state.visitType === 'OPD' ? 'selected' : ''}>OPD</option>
                    <option value="Follow-up" ${state.visitType === 'Follow-up' ? 'selected' : ''}>Follow-up</option>
                    <option value="Video Consult" ${state.visitType === 'Video Consult' ? 'selected' : ''}>Video Consult</option>
                    <option value="Post-Op" ${state.visitType === 'Post-Op' ? 'selected' : ''}>Post-Op</option>
                  </select>
                </div>
                <div class="rx-field">
                  <label>Rx Date</label>
                  <input type="date" id="rxDate" value="${esc(state.date)}"/>
                </div>
              </div>
            </div>

            <!-- Patient Details & Vitals -->
            <div class="rx-card">
              <div class="rx-card-head">
                <div class="rx-card-title">👤 Patient Details &amp; Vitals</div>
                <button type="button" class="rx-mini-btn" id="rxLookupBtn">🔍 Find by Mobile/UHID</button>
              </div>
              <div class="rx-grid-2" style="margin-bottom:10px;">
                <div class="rx-field">
                  <label>Mobile Number (Used as UHID) *</label>
                  <input type="tel" id="rxPhone" value="${esc(state.phone)}" placeholder="10-digit mobile e.g. 9876543210"/>
                </div>
                <div class="rx-field">
                  <label>Patient Full Name *</label>
                  <input type="text" id="rxPatientName" value="${esc(state.patientName)}" placeholder="e.g. Rajinder Singh"/>
                </div>
              </div>
              <div class="rx-grid-3" style="margin-bottom:10px;">
                <div class="rx-field">
                  <label>City / Address</label>
                  <input type="text" id="rxCity" value="${esc(state.city)}" placeholder="e.g. Mohali / Kharar"/>
                </div>
                <div class="rx-field">
                  <label>Age (Yrs)</label>
                  <input type="text" id="rxAge" value="${esc(state.age)}" placeholder="e.g. 52"/>
                </div>
                <div class="rx-field">
                  <label>Gender</label>
                  <select id="rxGender">
                    <option value="Male" ${state.gender === 'Male' ? 'selected' : ''}>Male</option>
                    <option value="Female" ${state.gender === 'Female' ? 'selected' : ''}>Female</option>
                    <option value="Other" ${state.gender === 'Other' ? 'selected' : ''}>Other</option>
                  </select>
                </div>
              </div>
              <div class="rx-grid-5">
                <div class="rx-field"><label>BP</label><input type="text" id="rxBP" value="${esc(state.bp)}" placeholder="120/80"/></div>
                <div class="rx-field"><label>Pulse</label><input type="text" id="rxPulse" value="${esc(state.pulse)}" placeholder="76/m"/></div>
                <div class="rx-field"><label>Temp</label><input type="text" id="rxTemp" value="${esc(state.temp)}" placeholder="98.4°F"/></div>
                <div class="rx-field"><label>Wt (kg)</label><input type="text" id="rxWeight" value="${esc(state.weight)}" placeholder="70"/></div>
                <div class="rx-field"><label>SpO₂</label><input type="text" id="rxSpo2" value="${esc(state.spo2)}" placeholder="98%"/></div>
              </div>

              ${lastVisit ? `
              <div class="rx-revisit-banner" id="rxRevisitBanner">
                <div class="rx-revisit-head">
                  <strong>🔄 Returning Patient (UHID: ${esc(activeUhid)}) — ${pastVisits.length} Previous Visit(s)</strong>
                  <div class="rx-revisit-actions">
                    <button type="button" class="rx-mini-btn" id="rxCloneLastMedsBtn">📋 Copy Last Meds</button>
                    <button type="button" class="rx-mini-btn" id="rxFilterHistBtn">🕒 View Past Visits</button>
                  </div>
                </div>
                <div style="font-size:11.5px;color:#334155;">
                  <strong>Last Visit (${esc(lastVisit.date)} · ${esc(lastVisit.rxId)}):</strong> ${esc(lastVisit.diagnosis || 'General Consult')}
                  ${(lastVisit.meds && lastVisit.meds.length) ? ` · Meds: ${lastVisit.meds.map(m => esc(m.name)).join(', ')}` : ''}
                </div>
                <label style="display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11.5px;font-weight:600;cursor:pointer;">
                  <input type="checkbox" id="rxIncludePastCheck" ${state.includePastRecords ? 'checked' : ''}/>
                  Print Previous Visit Summary on E-Prescription
                </label>
              </div>` : ''}
            </div>

            <!-- Present History, Past Medical Illness / History & Diagnosis -->
            <div class="rx-card">
              <div class="rx-card-head">
                <div class="rx-card-title">🩺 Medical History, Clinical Notes &amp; Presets</div>
              </div>
              <div class="rx-chips" style="margin-bottom:10px;">
                <button type="button" class="rx-chip" data-preset="stone">⚡ Kidney / Ureter Stone</button>
                <button type="button" class="rx-chip" data-preset="bph">🔬 BPH / Prostate</button>
                <button type="button" class="rx-chip" data-preset="uti">💧 UTI / Cystitis</button>
                <button type="button" class="rx-chip" data-preset="postop">🤖 Post-Op Care</button>
                <button type="button" class="rx-chip" data-preset="andrology">👨 Andrology</button>
              </div>
              <div class="rx-grid-2" style="margin-bottom:10px;">
                <div class="rx-field">
                  <label>Chief Complaints</label>
                  <input type="text" id="rxComplaints" value="${esc(state.complaints)}" placeholder="e.g. Flank pain, dysuria"/>
                </div>
                <div class="rx-field">
                  <label>Known Drug Allergies</label>
                  <input type="text" id="rxAllergies" value="${esc(state.allergies)}" placeholder="e.g. Nil / Sulfa drugs"/>
                </div>
              </div>
              <div class="rx-field" style="margin-bottom:10px;">
                <label>Present Medical History (HPI)</label>
                <textarea id="rxPresentHistory" rows="2" placeholder="Onset, duration, severity, associated symptoms, current medications...">${esc(state.presentHistory)}</textarea>
              </div>
              <div class="rx-field" style="margin-bottom:8px;">
                <label>Past Medical Illness / History (Quick Select or Type)</label>
                <div class="rx-chips" id="rxPastChips" style="margin-bottom:6px;">
                  ${PAST_ILLNESS_CHIPS.map(p => {
                    const active = (state.pastHistory || '').toLowerCase().includes(p.toLowerCase());
                    return `<button type="button" class="rx-chip ${active ? 'active' : ''}" data-past="${esc(p)}">${active ? '✓ ' : '+ '}${esc(p)}</button>`;
                  }).join('')}
                </div>
                <textarea id="rxPastHistory" rows="2" placeholder="DM, HTN, CAD, CKD, previous surgeries, stone history...">${esc(state.pastHistory)}</textarea>
              </div>
              <div class="rx-field">
                <label>Provisional / Final Diagnosis</label>
                <input type="text" id="rxDiagnosis" value="${esc(state.diagnosis)}" placeholder="e.g. Left Lower Ureteric Calculus 6mm"/>
              </div>
            </div>

            <!-- Medicines Builder -->
            <div class="rx-card">
              <div class="rx-card-head">
                <div class="rx-card-title">💊 ℞ Medicines</div>
                <button type="button" class="rx-add-med-btn" id="rxAddMedBtn">➕ Add Medicine</button>
              </div>
              <datalist id="rxMedSuggestions">
                ${UROLOGY_MEDS.map(m => `<option value="${esc(m)}"></option>`).join('')}
              </datalist>
              <div class="rx-med-list" id="rxMedList"></div>
            </div>

            <!-- Investigations & Advice -->
            <div class="rx-card">
              <div class="rx-card-head">
                <div class="rx-card-title">🧪 Investigations &amp; Follow-up Advice</div>
              </div>
              <div class="rx-chips" id="rxTestChips" style="margin-bottom:10px;"></div>
              <div class="rx-field" style="margin-bottom:10px;">
                <label>Other Investigations / Lab Notes</label>
                <input type="text" id="rxCustomTests" placeholder="Type extra test and press Enter to add"/>
              </div>
              <div class="rx-field" style="margin-bottom:10px;">
                <label>Dietary / General Instructions</label>
                <textarea id="rxAdvice" rows="2" placeholder="Hydration, dietary advice, warning signs...">${esc(state.advice)}</textarea>
              </div>
              <div class="rx-field">
                <label>Follow-Up</label>
                <input type="text" id="rxFollowup" value="${esc(state.followup)}" placeholder="e.g. After 7 days with reports"/>
              </div>
            </div>

            <!-- Saved Prescriptions & Backup -->
            <div class="rx-card">
              <div class="rx-card-head" style="flex-wrap:wrap;">
                <div class="rx-card-title">📂 Saved Prescriptions (${savedRx.length})</div>
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <input type="text" id="rxHistSearch" placeholder="Search UHID / mobile / name..." style="padding:5px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;width:180px;"/>
                  <button type="button" class="rx-mini-btn" id="rxBackupBtn" title="Download all prescriptions & patient records">💾 Backup</button>
                  <button type="button" class="rx-mini-btn" id="rxRestoreBtn" title="Restore from backup file">📂 Restore</button>
                  <input type="file" id="rxRestoreInput" accept="application/json,.json" style="display:none;"/>
                </div>
              </div>
              <div class="rx-history-list" id="rxHistoryList"></div>
            </div>
          </div>

          <!-- RIGHT: LIVE A4 PRESCRIPTION PREVIEW -->
          <div class="rx-preview-pane">
            <div class="rx-paper-wrap">
              <div class="rx-paper" id="rxPaper">
                ${state.letterheadMode === 'full' ? `
                <div class="rx-paper-accent"></div>
                <div class="rx-paper-header">
                  <div class="rx-paper-doc">
                    <img src="${esc(logoSrc)}" alt="Doctor Logo" class="rx-paper-logo" id="rxPaperLogo"/>
                    <div>
                      <h3 id="rxPrevDocName">${esc(info.doctorName)}</h3>
                      <div class="rx-paper-creds">${esc(info.doctorCreds)}</div>
                      <div class="rx-paper-role">
                        ${esc(info.doctorTitle)}<br/>
                        <strong>${esc(info.doctorRegNo)}</strong>
                      </div>
                    </div>
                  </div>
                  <div class="rx-paper-clinic" id="rxPrevClinic"></div>
                </div>
                <div class="rx-paper-strip">
                  <span>${esc(info.doctorRegNo)} · Robotic Urology · Endourology · Andrology</span>
                  <span id="rxPrevId">${esc(state.rxId)} · ${esc(state.visitType)}</span>
                </div>` : `
                <div class="rx-manual-spacer" style="height:${state.letterheadTopMm}mm;">
                  <span>Pre-Printed Manual Letterhead Area (${state.letterheadTopMm} mm — blank on print)</span>
                </div>
                <div class="rx-manual-meta">
                  <span id="rxPrevClinicLabel"></span>
                  <span id="rxPrevId">${esc(state.rxId)} · ${esc(state.visitType)}</span>
                </div>`}

                <div class="rx-paper-patient" id="rxPrevPatient"></div>
                <div class="rx-paper-vitals" id="rxPrevVitals" style="display:none;"></div>
                <div class="rx-paper-clinical" id="rxPrevClinical" style="display:none;"></div>

                <div class="rx-paper-body">
                  <div class="rx-symbol">℞</div>
                  <table class="rx-table">
                    <thead>
                      <tr>
                        <th style="width:26px;">#</th>
                        <th>Medicine</th>
                        <th style="width:76px;">Dosage</th>
                        <th style="width:92px;">Timing</th>
                        <th style="width:72px;">Duration</th>
                      </tr>
                    </thead>
                    <tbody id="rxPrevMeds"></tbody>
                  </table>
                  <div class="rx-paper-extras" id="rxPrevExtras" style="display:none;"></div>
                </div>

                <div class="rx-paper-sign">
                  <div>${state.letterheadMode === 'full' ? "Generated digitally · Valid with doctor's signature" : ''}</div>
                  <div class="rx-sign-box">
                    <div style="height:28px;"></div>
                    <div class="rx-sign-line" id="rxPrevSignName">${esc(info.doctorName)}</div>
                    <div style="font-size:10px;font-weight:600;color:#334155;">${esc(info.doctorCreds)}</div>
                    <div style="font-size:9.5px;color:#475569;">${esc(info.doctorTitle)}</div>
                    <div style="font-size:9.5px;font-weight:700;color:#0c1a2e;">${esc(info.doctorRegNo)}</div>
                  </div>
                </div>
                ${state.letterheadMode === 'full' ? `<div class="rx-paper-footer" id="rxPrevFooter"></div>` : `<div style="height:10mm;"></div>`}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    bindEvents();
    renderMedRows();
    renderTestChips();
    renderHistory();
    renderPreview();
  }

  function renderMedRows() {
    const list = document.getElementById('rxMedList');
    if (!list) return;
    list.innerHTML = state.meds.map((m, i) => `
      <div class="rx-med-row" data-med-idx="${i}">
        <div class="rx-med-top">
          <select class="rx-m-type">
            ${['Tab.', 'Cap.', 'Syp.', 'Inj.', 'Sachet', 'Gel', 'Drops'].map(t => `<option value="${t}" ${m.type === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          <input type="text" class="rx-m-name" list="rxMedSuggestions" value="${esc(m.name)}" placeholder="Medicine name &amp; strength..."/>
          <button type="button" class="rx-med-del" title="Remove">✕</button>
        </div>
        <div class="rx-med-bottom">
          <input type="text" class="rx-m-dose" value="${esc(m.dose)}" placeholder="1-0-1 / SOS"/>
          <input type="text" class="rx-m-timing" value="${esc(m.timing)}" placeholder="After Meals"/>
          <input type="text" class="rx-m-duration" value="${esc(m.duration)}" placeholder="5 Days"/>
          <input type="text" class="rx-m-note" value="${esc(m.note)}" placeholder="Special instruction"/>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.rx-med-row').forEach(row => {
      const idx = parseInt(row.getAttribute('data-med-idx'), 10);
      const bindField = (sel, key) => {
        const el = row.querySelector(sel);
        if (!el) return;
        el.oninput = el.onchange = () => {
          state.meds[idx][key] = el.value;
          renderPreview();
        };
      };
      bindField('.rx-m-type', 'type');
      bindField('.rx-m-name', 'name');
      bindField('.rx-m-dose', 'dose');
      bindField('.rx-m-timing', 'timing');
      bindField('.rx-m-duration', 'duration');
      bindField('.rx-m-note', 'note');

      row.querySelector('.rx-med-del').onclick = () => {
        if (state.meds.length === 1) {
          state.meds[0] = createEmptyMed();
        } else {
          state.meds.splice(idx, 1);
        }
        renderMedRows();
        renderPreview();
      };
    });
  }

  function renderTestChips() {
    const wrap = document.getElementById('rxTestChips');
    if (!wrap) return;
    const allChips = Array.from(new Set([...INVESTIGATION_CHIPS, ...state.tests]));
    wrap.innerHTML = allChips.map(t => {
      const active = state.tests.includes(t);
      return `<button type="button" class="rx-chip ${active ? 'active' : ''}" data-test="${esc(t)}">${active ? '✓ ' : '+ '}${esc(t)}</button>`;
    }).join('');
    wrap.querySelectorAll('.rx-chip').forEach(btn => {
      btn.onclick = () => {
        const t = btn.getAttribute('data-test');
        const idx = state.tests.indexOf(t);
        if (idx >= 0) state.tests.splice(idx, 1);
        else state.tests.push(t);
        renderTestChips();
        renderPreview();
      };
    });
  }

  function renderHistory(query) {
    const wrap = document.getElementById('rxHistoryList');
    if (!wrap) return;
    const q = (query || '').trim().toLowerCase();
    const list = loadSavedList().slice().reverse();
    const filtered = q
      ? list.filter(r =>
          (r.patientName || '').toLowerCase().includes(q) ||
          (r.phone || '').toLowerCase().includes(q) ||
          (r.uhid || '').toLowerCase().includes(q) ||
          (r.rxId || '').toLowerCase().includes(q) ||
          (r.diagnosis || '').toLowerCase().includes(q))
      : list;

    if (filtered.length === 0) {
      wrap.innerHTML = `<div style="text-align:center;color:#64748b;font-size:12.5px;padding:16px;">No saved prescriptions${q ? ' matching "' + esc(q) + '"' : ' yet'}.</div>`;
      return;
    }

    wrap.innerHTML = filtered.map(r => `
      <div class="rx-hist-item">
        <div class="rx-hist-info">
          <strong>${esc(r.patientName || 'Unnamed Patient')} <span style="color:#0ea5e9;font-size:11px;">(${esc(r.rxId)})</span></strong>
          <span>UHID: ${esc(r.uhid || normalizeUhidFromPhone(r.phone) || '—')} · ${esc(r.date || '')} · ${esc(r.diagnosis || 'General Consult')} · ${(r.meds || []).filter(m => m.name).length} med(s)</span>
        </div>
        <div class="rx-hist-btns">
          <button type="button" class="rx-hist-btn" data-load-id="${esc(r.rxId)}">📂 Open</button>
          <button type="button" class="rx-hist-btn" data-newvisit-id="${esc(r.rxId)}" title="Start new revisit for this patient">🔄 Revisit</button>
          <button type="button" class="rx-hist-btn del" data-del-id="${esc(r.rxId)}">🗑️</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-load-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-load-id');
        const found = loadSavedList().find(x => x.rxId === id);
        if (found) {
          Object.assign(state, JSON.parse(JSON.stringify(found)));
          if (!state.uhid) state.uhid = normalizeUhidFromPhone(state.phone);
          if (!Array.isArray(state.meds) || state.meds.length === 0) state.meds = [createEmptyMed()];
          if (!Array.isArray(state.tests)) state.tests = [];
          renderFull();
          notify('📂 Loaded prescription ' + id, 'success');
        }
      };
    });

    wrap.querySelectorAll('[data-newvisit-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-newvisit-id');
        const found = loadSavedList().find(x => x.rxId === id);
        if (found) {
          resetState();
          state.phone = found.phone || found.uhid || '';
          state.uhid = found.uhid || normalizeUhidFromPhone(found.phone);
          state.clinicKey = found.clinicKey || 'max';
          lookupPatientByUhidOrPhone(state.uhid || state.phone, false);
          renderFull();
        }
      };
    });

    wrap.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-del-id');
        if (!confirm('Delete prescription ' + id + '?')) return;
        const next = loadSavedList().filter(x => x.rxId !== id);
        if (saveList(next)) {
          renderHistory(document.getElementById('rxHistSearch')?.value);
          notify('🗑️ Prescription deleted', 'warning');
        }
      };
    });
  }

  function renderPreview() {
    const info = getSiteContact();
    const isMax = state.clinicKey !== 'clinic2';
    const activeUhid = state.uhid || normalizeUhidFromPhone(state.phone);
    const pastVisits = getPastVisitsForUhid(activeUhid, state.rxId);
    const lastVisit = pastVisits.length > 0 ? pastVisits[pastVisits.length - 1] : null;

    const clinicEl = document.getElementById('rxPrevClinic');
    if (clinicEl) {
      clinicEl.innerHTML = isMax
        ? `<strong>${esc(info.maxName)}</strong>${esc(info.maxAddr)}<br/>Helpline: ${esc(info.maxPhone)} · WA: ${esc(info.maxWa)}`
        : `<strong>${esc(info.clinic2Name)}</strong>${esc(info.clinic2Addr)}<br/>Mob No. ${esc(info.clinic2Phone)}`;
    }

    const clinicLbl = document.getElementById('rxPrevClinicLabel');
    if (clinicLbl) {
      clinicLbl.textContent = isMax ? info.maxName : info.clinic2Name;
    }

    const prevId = document.getElementById('rxPrevId');
    if (prevId) prevId.textContent = `${state.rxId} · ${state.visitType}`;

    const patEl = document.getElementById('rxPrevPatient');
    if (patEl) {
      const ageGender = [state.age ? state.age + ' Y' : '', state.gender].filter(Boolean).join(' / ');
      patEl.innerHTML = `
        <div><strong>Patient:</strong> ${esc(state.patientName || '____________________')}</div>
        <div><strong>Age/Sex:</strong> ${esc(ageGender || '________')}</div>
        <div><strong>Date:</strong> ${esc(state.date || '')}</div>
        <div><strong>UHID (Mob):</strong> ${esc(activeUhid || '______________')}</div>
        <div><strong>Phone:</strong> ${esc(state.phone || '______________')}</div>
        <div><strong>City:</strong> ${esc(state.city || '______________')}</div>
      `;
    }

    const vitalsEl = document.getElementById('rxPrevVitals');
    if (vitalsEl) {
      const items = [];
      if (state.bp) items.push(`<span><strong>BP:</strong> ${esc(state.bp)} mmHg</span>`);
      if (state.pulse) items.push(`<span><strong>Pulse:</strong> ${esc(state.pulse)}</span>`);
      if (state.temp) items.push(`<span><strong>Temp:</strong> ${esc(state.temp)}</span>`);
      if (state.weight) items.push(`<span><strong>Wt:</strong> ${esc(state.weight)} kg</span>`);
      if (state.spo2) items.push(`<span><strong>SpO₂:</strong> ${esc(state.spo2)}</span>`);
      vitalsEl.style.display = items.length ? 'flex' : 'none';
      vitalsEl.innerHTML = items.join('');
    }

    const clinEl = document.getElementById('rxPrevClinical');
    if (clinEl) {
      const lines = [];
      if (state.complaints) lines.push(`<span><strong>Chief Complaints:</strong> ${esc(state.complaints)}</span>`);
      if (state.presentHistory) lines.push(`<span><strong>Present Medical History:</strong> ${esc(state.presentHistory)}</span>`);
      if (state.pastHistory) lines.push(`<span><strong>Past Medical Illness / History:</strong> ${esc(state.pastHistory)}</span>`);
      if (state.allergies) lines.push(`<span style="color:#b91c1c;"><strong>Allergies:</strong> ${esc(state.allergies)}</span>`);
      if (state.diagnosis) lines.push(`<span><strong>Diagnosis:</strong> ${esc(state.diagnosis)}</span>`);
      if (state.includePastRecords && lastVisit) {
        const prevMeds = (lastVisit.meds || []).filter(m => m.name).map(m => `${m.type} ${m.name} (${m.dose})`).join(', ');
        lines.push(`<div class="rx-past-records-box"><strong>Previous Visit Record (${esc(lastVisit.date)} · ${esc(lastVisit.rxId)}):</strong> ${esc(lastVisit.diagnosis || 'Consultation')}${prevMeds ? ' — Rx: ' + esc(prevMeds) : ''}</div>`);
      }
      clinEl.style.display = lines.length ? 'flex' : 'none';
      clinEl.innerHTML = lines.join('');
    }

    const medsBody = document.getElementById('rxPrevMeds');
    if (medsBody) {
      const validMeds = state.meds.filter(m => m.name && m.name.trim());
      if (validMeds.length === 0) {
        medsBody.innerHTML = `<tr><td colspan="5" style="color:#94a3b8;font-style:italic;padding:16px 6px;">Add medicines on the left to populate prescription…</td></tr>`;
      } else {
        medsBody.innerHTML = validMeds.map((m, i) => `
          <tr>
            <td>${i + 1}.</td>
            <td>
              <strong>${esc(m.type)} ${esc(m.name)}</strong>
              ${m.note ? `<span class="rx-med-note">Note: ${esc(m.note)}</span>` : ''}
            </td>
            <td>${esc(m.dose)}</td>
            <td>${esc(m.timing)}</td>
            <td>${esc(m.duration)}</td>
          </tr>
        `).join('');
      }
    }

    const extrasEl = document.getElementById('rxPrevExtras');
    if (extrasEl) {
      const ex = [];
      if (state.tests.length > 0) {
        ex.push(`<div><strong>Advised Investigations:</strong> ${state.tests.map(esc).join(' · ')}</div>`);
      }
      if (state.advice) {
        ex.push(`<div><strong>Advice / Instructions:</strong> ${esc(state.advice)}</div>`);
      }
      if (state.followup) {
        ex.push(`<div><strong>Follow-Up:</strong> ${esc(state.followup)}</div>`);
      }
      extrasEl.style.display = ex.length ? 'flex' : 'none';
      extrasEl.innerHTML = ex.join('');
    }

    const footerEl = document.getElementById('rxPrevFooter');
    if (footerEl) {
      footerEl.innerHTML = `
        <span>🏥 ${esc(info.maxName)} (${esc(info.maxPhone)})</span>
        <span>🩺 ${esc(info.clinic2Name)}, Kharar (Mob: ${esc(info.clinic2Phone)})</span>
      `;
    }
  }

  function bindEvents() {
    const bindInput = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.oninput = el.onchange = () => {
        state[key] = el.value;
        renderPreview();
      };
    };

    bindInput('rxVisitType', 'visitType');
    bindInput('rxDate', 'date');
    bindInput('rxPatientName', 'patientName');
    bindInput('rxAge', 'age');
    bindInput('rxGender', 'gender');
    bindInput('rxCity', 'city');
    bindInput('rxBP', 'bp');
    bindInput('rxPulse', 'pulse');
    bindInput('rxTemp', 'temp');
    bindInput('rxWeight', 'weight');
    bindInput('rxSpo2', 'spo2');
    bindInput('rxComplaints', 'complaints');
    bindInput('rxAllergies', 'allergies');
    bindInput('rxPresentHistory', 'presentHistory');
    bindInput('rxPastHistory', 'pastHistory');
    bindInput('rxDiagnosis', 'diagnosis');
    bindInput('rxAdvice', 'advice');
    bindInput('rxFollowup', 'followup');

    // Phone = UHID auto-sync & auto-lookup when 10 digits typed
    const phoneEl = document.getElementById('rxPhone');
    const uhidEl = document.getElementById('rxUhid');
    if (phoneEl) {
      phoneEl.oninput = () => {
        state.phone = phoneEl.value;
        const autoUhid = normalizeUhidFromPhone(phoneEl.value);
        state.uhid = autoUhid;
        if (uhidEl) uhidEl.value = autoUhid;
        if (autoUhid.length === 10 && autoUhid !== state._lastLookupUhid) {
          const found = lookupPatientByUhidOrPhone(autoUhid, false);
          if (found) {
            renderFull();
            return;
          }
        }
        renderPreview();
      };
    }
    if (uhidEl) {
      uhidEl.oninput = () => {
        state.uhid = uhidEl.value.trim();
        renderPreview();
      };
    }

    const lookupBtn = document.getElementById('rxLookupBtn');
    if (lookupBtn) {
      lookupBtn.onclick = () => {
        const q = (uhidEl && uhidEl.value.trim()) || (phoneEl && phoneEl.value.trim());
        const found = lookupPatientByUhidOrPhone(q, false);
        if (found) renderFull();
        else notify('ℹ️ No prior record found for UHID/Mobile ' + (q || ''), 'info');
      };
    }

    // Returning patient dropdown
    const patSel = document.getElementById('rxPatientImport');
    if (patSel) {
      patSel.onchange = () => {
        if (!patSel.value) return;
        resetState();
        state.uhid = patSel.value;
        state.phone = patSel.value;
        lookupPatientByUhidOrPhone(patSel.value, false);
        renderFull();
      };
    }

    // Letterhead Mode toggle (Without Letterhead vs With Letterhead)
    state.mountEl.querySelectorAll('.rx-lh-opt').forEach(btn => {
      btn.onclick = () => {
        state.letterheadMode = btn.getAttribute('data-lh');
        saveSettings();
        renderFull();
      };
    });

    const topMmEl = document.getElementById('rxTopMm');
    if (topMmEl) {
      topMmEl.oninput = topMmEl.onchange = () => {
        const val = Math.max(0, Math.min(90, parseInt(topMmEl.value, 10) || 0));
        state.letterheadTopMm = val;
        saveSettings();
        const spacer = document.querySelector('.rx-manual-spacer');
        if (spacer) {
          spacer.style.height = val + 'mm';
          const sp = spacer.querySelector('span');
          if (sp) sp.textContent = `Pre-Printed Manual Letterhead Area (${val} mm — blank on print)`;
        }
      };
    }

    // Clinic selector
    state.mountEl.querySelectorAll('.rx-clinic-pill').forEach(btn => {
      btn.onclick = () => {
        state.clinicKey = btn.getAttribute('data-clinic');
        state.mountEl.querySelectorAll('.rx-clinic-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderPreview();
      };
    });

    // Import from Appointments (and auto-merge with UHID history if returning!)
    const apptSel = document.getElementById('rxApptImport');
    if (apptSel) {
      apptSel.onchange = () => {
        if (apptSel.value === '') return;
        const appts = getAppointments();
        const appt = appts[parseInt(apptSel.value, 10)];
        if (appt) loadPatientFromAppointment(appt, true);
      };
    }

    // Revisit banner actions
    const cloneMedsBtn = document.getElementById('rxCloneLastMedsBtn');
    if (cloneMedsBtn) {
      cloneMedsBtn.onclick = () => {
        const past = getPastVisitsForUhid(state.uhid || state.phone, state.rxId);
        const last = past[past.length - 1];
        if (!last) return;
        if (last.diagnosis && !state.diagnosis) state.diagnosis = last.diagnosis;
        if (last.presentHistory && !state.presentHistory) state.presentHistory = last.presentHistory;
        if (Array.isArray(last.meds) && last.meds.length) state.meds = JSON.parse(JSON.stringify(last.meds));
        if (Array.isArray(last.tests) && last.tests.length) state.tests = last.tests.slice();
        if (last.advice && !state.advice) state.advice = last.advice;
        renderFull();
        notify('📋 Copied medications from ' + last.rxId, 'success');
      };
    }

    const filterHistBtn = document.getElementById('rxFilterHistBtn');
    if (filterHistBtn) {
      filterHistBtn.onclick = () => {
        const hs = document.getElementById('rxHistSearch');
        const uhid = state.uhid || normalizeUhidFromPhone(state.phone);
        if (hs) {
          hs.value = uhid;
          renderHistory(uhid);
          hs.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
    }

    const incPastChk = document.getElementById('rxIncludePastCheck');
    if (incPastChk) {
      incPastChk.onchange = () => {
        state.includePastRecords = incPastChk.checked;
        renderPreview();
      };
    }

    // Past Medical Illness quick toggle chips
    const pastChipsWrap = document.getElementById('rxPastChips');
    if (pastChipsWrap) {
      pastChipsWrap.querySelectorAll('[data-past]').forEach(btn => {
        btn.onclick = () => {
          const item = btn.getAttribute('data-past');
          const parts = (state.pastHistory || '').split(',').map(s => s.trim()).filter(Boolean);
          const idx = parts.findIndex(p => p.toLowerCase() === item.toLowerCase());
          if (idx >= 0) parts.splice(idx, 1);
          else parts.push(item);
          state.pastHistory = parts.join(', ');
          const ta = document.getElementById('rxPastHistory');
          if (ta) ta.value = state.pastHistory;
          btn.classList.toggle('active', idx < 0);
          btn.textContent = (idx < 0 ? '✓ ' : '+ ') + item;
          renderPreview();
        };
      });
    }

    // Urology condition presets
    state.mountEl.querySelectorAll('[data-preset]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.getAttribute('data-preset');
        const p = PRESETS[key];
        if (!p) return;
        state.diagnosis = p.diagnosis;
        state.complaints = p.complaints;
        if (p.presentHistory) state.presentHistory = p.presentHistory;
        state.meds = JSON.parse(JSON.stringify(p.meds));
        state.tests = p.tests.slice();
        state.advice = p.advice;
        state.followup = p.followup;
        renderFull();
        notify('⚡ Applied preset: ' + p.diagnosis, 'success');
      };
    });

    // Add medicine
    const addMedBtn = document.getElementById('rxAddMedBtn');
    if (addMedBtn) {
      addMedBtn.onclick = () => {
        state.meds.push(createEmptyMed());
        renderMedRows();
        const inputs = document.querySelectorAll('.rx-m-name');
        if (inputs.length) inputs[inputs.length - 1].focus();
      };
    }

    // Custom test input
    const customTestEl = document.getElementById('rxCustomTests');
    if (customTestEl) {
      customTestEl.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = customTestEl.value.trim();
          if (val && !state.tests.includes(val)) {
            state.tests.push(val);
            customTestEl.value = '';
            renderTestChips();
            renderPreview();
          }
        }
      };
    }

    // History search & Backup/Restore
    const histSearch = document.getElementById('rxHistSearch');
    if (histSearch) {
      histSearch.oninput = () => renderHistory(histSearch.value);
    }
    const backupBtn = document.getElementById('rxBackupBtn');
    if (backupBtn) backupBtn.onclick = exportRxBackup;
    const restoreBtn = document.getElementById('rxRestoreBtn');
    const restoreInput = document.getElementById('rxRestoreInput');
    if (restoreBtn && restoreInput) {
      restoreBtn.onclick = () => restoreInput.click();
      restoreInput.onchange = () => importRxBackup(restoreInput.files[0]);
    }

    // Toolbar actions
    const newBtn = document.getElementById('rxNewBtn');
    if (newBtn) newBtn.onclick = () => { resetState(); renderFull(); notify('🆕 Ready for new prescription', 'info'); };

    const saveBtn = document.getElementById('rxSaveBtn');
    if (saveBtn) saveBtn.onclick = saveCurrentRx;

    const printBtn = document.getElementById('rxPrintBtn');
    if (printBtn) printBtn.onclick = printCurrentRx;

    const waBtn = document.getElementById('rxWaBtn');
    if (waBtn) waBtn.onclick = sendRxWhatsApp;

    const lockBtn = document.getElementById('rxLockBtn');
    if (lockBtn) lockBtn.onclick = () => {
      setRxAuthenticated(false);
      renderFull();
      notify('🔒 E-Prescription locked', 'info');
    };
  }

  function saveCurrentRx() {
    if (!state.patientName.trim()) {
      notify('⚠️ Please enter Patient Name before saving.', 'warning');
      return false;
    }
    const uhid = state.uhid || normalizeUhidFromPhone(state.phone);
    state.uhid = uhid;

    const list = loadSavedList();
    const record = {
      rxId: state.rxId,
      uhid,
      clinicKey: state.clinicKey,
      date: state.date,
      visitType: state.visitType,
      patientName: state.patientName,
      age: state.age,
      gender: state.gender,
      phone: state.phone,
      city: state.city,
      bp: state.bp,
      pulse: state.pulse,
      temp: state.temp,
      weight: state.weight,
      spo2: state.spo2,
      allergies: state.allergies,
      complaints: state.complaints,
      presentHistory: state.presentHistory,
      pastHistory: state.pastHistory,
      diagnosis: state.diagnosis,
      meds: state.meds.filter(m => m.name && m.name.trim()),
      tests: state.tests.slice(),
      advice: state.advice,
      followup: state.followup,
      savedAt: Date.now()
    };
    const idx = list.findIndex(r => r.rxId === state.rxId);
    if (idx >= 0) list[idx] = record;
    else list.push(record);

    if (!saveList(list)) return false;

    // Update Master Patient UHID Registry so revisit auto-fills all details
    if (uhid) {
      const reg = loadPatientRegistry();
      const visitCount = list.filter(r => (r.uhid || normalizeUhidFromPhone(r.phone)) === uhid).length;
      reg[uhid] = {
        uhid,
        patientName: state.patientName,
        age: state.age,
        gender: state.gender,
        phone: state.phone || uhid,
        city: state.city,
        allergies: state.allergies,
        pastHistory: state.pastHistory,
        visitCount,
        lastVisitDate: state.date,
        lastDiagnosis: state.diagnosis,
        lastRxId: state.rxId
      };
      savePatientRegistry(reg);
    }

    renderHistory(document.getElementById('rxHistSearch')?.value);
    notify(`💾 Saved ${state.rxId}${uhid ? ' (UHID: ' + uhid + ')' : ''}!`, 'success');
    return true;
  }

  function exportRxBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      prescriptions: loadSavedList(),
      patientsByUHID: loadPatientRegistry()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eprescriptions_backup_${todayFormatted()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify('💾 E-Prescription backup downloaded!', 'success');
  }

  function importRxBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (Array.isArray(parsed.prescriptions)) {
          const existing = loadSavedList();
          const map = new Map(existing.map(r => [r.rxId, r]));
          parsed.prescriptions.forEach(r => { if (r && r.rxId) map.set(r.rxId, r); });
          saveList(Array.from(map.values()));
        }
        if (parsed.patientsByUHID && typeof parsed.patientsByUHID === 'object') {
          const reg = { ...loadPatientRegistry(), ...parsed.patientsByUHID };
          savePatientRegistry(reg);
        }
        renderFull();
        notify('📂 Backup restored successfully!', 'success');
      } catch (err) {
        notify('❌ Invalid backup JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  }

  function printCurrentRx() {
    if (state.patientName.trim()) saveCurrentRx();
    document.body.classList.add('rx-printing');
    const cleanup = () => document.body.classList.remove('rx-printing');
    window.addEventListener('afterprint', cleanup, { once: true });
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1000);
    }, 80);
  }

  function sendRxWhatsApp() {
    const info = getSiteContact();
    const validMeds = state.meds.filter(m => m.name && m.name.trim());
    const uhid = state.uhid || normalizeUhidFromPhone(state.phone);
    const clinicLine = state.clinicKey === 'clinic2'
      ? `${info.clinic2Name}, Kharar (Mob: ${info.clinic2Phone})`
      : `${info.maxName} (${info.maxPhone})`;

    const lines = [
      `*E-PRESCRIPTION — ${info.doctorName}*`,
      `${info.doctorCreds} | ${info.doctorTitle}`,
      `${info.doctorRegNo}`,
      `Clinic: ${clinicLine}`,
      `Rx ID: ${state.rxId}${uhid ? ' | UHID: ' + uhid : ''} | Date: ${state.date}`,
      `--------------------------------`,
      `*Patient:* ${state.patientName || 'Patient'}${state.age ? ' (' + state.age + 'Y/' + state.gender + ')' : ''}`,
      state.complaints ? `*Chief Complaints:* ${state.complaints}` : '',
      state.presentHistory ? `*Present History:* ${state.presentHistory}` : '',
      state.pastHistory ? `*Past Medical History:* ${state.pastHistory}` : '',
      state.diagnosis ? `*Diagnosis:* ${state.diagnosis}` : '',
      '',
      '*℞ Medicines:*',
      ...(validMeds.length
        ? validMeds.map((m, i) => `${i + 1}. ${m.type} ${m.name} — ${m.dose} (${m.timing}) × ${m.duration}${m.note ? ' [' + m.note + ']' : ''}`)
        : ['(No medicines listed)']),
      state.tests.length ? `\n*Investigations:* ${state.tests.join(', ')}` : '',
      state.advice ? `\n*Advice:* ${state.advice}` : '',
      state.followup ? `\n*Follow-Up:* ${state.followup}` : ''
    ].filter(x => x !== '');

    const rawPhone = (state.phone || '').replace(/[^0-9]/g, '');
    const waTarget = rawPhone.length === 10 ? ('91' + rawPhone) : rawPhone;
    const url = (waTarget ? `https://wa.me/${waTarget}` : 'https://wa.me/') + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank');
  }

  function loadPatientFromAppointment(appt, shouldRender) {
    if (!appt) return;
    resetState();
    state.phone = appt.phone || '';
    state.uhid = normalizeUhidFromPhone(appt.phone);
    state.clinicKey = appt.type === 'clinic-kharar' ? 'clinic2' : 'max';
    // Check if returning patient exists by UHID first (loads age, gender, allergies, pastHistory!)
    const found = lookupPatientByUhidOrPhone(state.uhid, true);
    if (!found) {
      state.patientName = appt.name || '';
      state.city = appt.city || '';
    } else if (!state.city && appt.city) {
      state.city = appt.city;
    }
    state.complaints = [appt.concern, appt.message].filter(Boolean).join(' — ');
    state.visitType = appt.type === 'video' ? 'Video Consult' : (found ? 'Follow-up' : 'OPD');

    if (shouldRender !== false && state.mountEl && isRxAuthenticated()) {
      renderFull();
      notify(`℞ Loaded ${state.patientName}${found ? ' (Returning UHID: ' + state.uhid + ')' : ''}`, 'success');
    } else if (state.mountEl) {
      renderFull();
    }
  }

  function init(mountId, opts) {
    const el = document.getElementById(mountId);
    if (!el) return;
    state.mountEl = el;
    state.standalone = !!(opts && opts.standalone);
    loadSettings();
    if (!state.rxId) resetState();
    renderFull();
  }

  function lock() {
    setRxAuthenticated(false);
    if (state.mountEl) renderFull();
  }

  global.EPrescriptionApp = {
    init,
    lock,
    isAuthenticated: isRxAuthenticated,
    loadPatientFromAppointment,
    refresh: renderFull
  };
})(window);
