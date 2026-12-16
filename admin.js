/* ============================================================
   DR. MANISH AHUJA – ADMIN PANEL JAVASCRIPT
   Full CMS with localStorage, BroadcastChannel, postMessage & site-data.js sync
   ============================================================ */
'use strict';

// ===== DEFAULT DATA =====
const DEFAULTS = {
  _updatedAt: 1797410500000,
  credentials: { user: 'manishahuja2001', pass: 'Manish@2001' },
  seo: {
    title: 'Dr. Manish Ahuja | Official Website – Best Urologist & Robotic Surgeon Mohali & Kharar',
    desc: 'Dr. Manish Ahuja (MBBS, MS, MCh) — Director Urology & Da Vinci Robotic Surgeon in Mohali & Kharar (21+ yrs, 14,000+ surgeries). Book Max Hospital or Clinic OPD.',
    keywords: 'Dr Manish Ahuja, Best Urologist in Mohali, Urologist in Kharar, Best Urologist in Chandigarh, Director Urology Max Superspecialty Hospital Mohali, Ahuja Diagnostic Centre Kidney Care Clinic Kharar, Da Vinci Robotic Surgery Mohali, HoLEP Mohali, Rezum Water Vapour Therapy Mohali, UroLift Mohali, HIVEC Therapy, Kidney Stone RIRS PCNL, Penile Implant, Peyronie\'s Disease, Andrologist Tricity',
    ogTitle: 'Dr. Manish Ahuja | Best Urologist & Robotic Surgeon in Mohali & Kharar',
    ogDesc: 'Director – Urology at Max Superspecialty Hospital, Mohali & Ahuja Diagnostic Centre & Kidney Care Clinic, Kharar. 21+ years experience, 14,000+ surgeries, Da Vinci Robotic Surgery, HoLEP, Rezūm, UroLift, HIVEC, RIRS & Andrology.',
    canonical: 'https://www.drmanishahuja.com/'
  },
  hero: {
    line1: 'Advanced Urology &',
    line2: 'Robotic Surgery',
    line3: 'in Mohali',
    subtitle: '<strong>Dr. Manish Ahuja &mdash; Director – Urology | MBBS, MS, MCh | Laser &amp; Robotic Surgeon | Andrologist</strong> — 21+ years of excellence in minimally invasive urology, da Vinci robotic surgery, advanced endourology &amp; andrology at Max Superspecialty Hospital, Mohali.',
    badge: '',
    btn1: 'Book Consultation',
    btn2: "WhatsApp Dr. Ahuja's Team",
    statYears: 21,
    statSurgeries: 14000,
    statReviews: 300,
    statRoboticLabel: 'Da Vinci'
  },
  about: {
    doctorName: 'Dr. Manish Ahuja',
    doctorTitle: 'Director – Urology',
    doctorYears: '21+',
    intro: 'Director – Urology at <strong>Max Superspecialty Hospital, Mohali</strong>, Dr. Manish Ahuja is an experienced urologist, laser surgeon and robotic surgeon with over <strong>21 years of experience</strong> in the diagnosis and treatment of a wide spectrum of urological disorders.',
    desc: 'With a special interest in minimally invasive surgery, advanced endourology, robotic surgery and andrology, Dr. Ahuja is committed to combining contemporary medical technology with evidence-based clinical practice and compassionate patient care. As <strong>Director – Urology</strong> at Max Superspecialty Hospital, Mohali, he aims to advance the delivery of specialised urological care by developing a comprehensive, technology-driven and patient-centric department. His vision is to make advanced surgical techniques, personalised treatment strategies and multidisciplinary expertise accessible to patients across Mohali, Chandigarh, the Tricity region and neighbouring states.<br/><br/>A former Associate Professor at Christian Medical College (CMC), Ludhiana, he subsequently spent 17 years at Fortis Hospital, Mohali, developing extensive expertise in advanced urology and minimally invasive surgery.<br/><br/>He undertook an international observership in robotic surgery at NewYork-Presbyterian Hospital, New York, USA, under the mentorship of Dr. Ashutosh Tewari.<br/><br/>His areas of specialisation include robotic urological surgery, HoLEP, Rezūm therapy, advanced laser prostate surgery, RIRS, Mini-PCNL, urethral reconstruction and andrology. He has a particular interest in innovative treatments for prostate disorders, kidney stones and complex urethral strictures.<br/><br/>With several pioneering contributions to urology in North India, Dr. Ahuja combines surgical expertise, contemporary technology and evidence-based medicine to deliver individualised patient care.<br/><br/>As Director – Urology at Max Superspecialty Hospital, Mohali, his vision is to advance comprehensive urological care through innovation, clinical excellence and academic development.',
    hospital: 'Max Superspecialty Hospital, Mohali',
    qualifications: [
      { icon: '🎓', degree: 'MBBS', institution: 'Medical Graduate' },
      { icon: '🏅', degree: 'MS (Surgery)', institution: 'Master of Surgery' },
      { icon: '⭐', degree: 'MCh (Urology)', institution: 'Super-Specialist – Laser & Robotic Surgery' },
      { icon: '🔬', degree: 'Andrologist', institution: 'Expert in Male Reproductive Medicine & Sexual Health' },
      { icon: '🤖', degree: 'Robotic Surgery Certified', institution: 'Da Vinci Robotic System – Director Level Expert' }
    ]
  },
  specialities: [
    { id: 1, anchor: 'robotic', icon: '🤖', title: 'Robotic Surgery', desc: 'Da Vinci robotic-assisted surgery for prostate, kidney, bladder, and adrenal gland with precision unmatched by open surgery.', tags: ['Robotic Prostatectomy', 'Robotic Nephrectomy', 'Robotic Cystectomy'], gradient: 'gradient-blue' },
    { id: 2, anchor: 'kidney', icon: '🫘', title: 'Kidney Diseases', desc: 'Expert management of kidney stones, kidney cancer, renal cysts, and hydronephrosis using minimally invasive approaches.', tags: ['Kidney Cancer Surgery', 'Kidney Stones', 'Laparoscopic Pyeloplasty'], gradient: 'gradient-teal' },
    { id: 3, anchor: 'prostate', icon: '🔬', title: 'Prostate Disorders', desc: 'Comprehensive prostate care from BPH to prostate cancer, including TURP, robotic prostatectomy and laser procedures.', tags: ['BPH / Enlarged Prostate', 'Prostate Cancer', 'TURP / HoLEP'], gradient: 'gradient-purple' },
    { id: 4, anchor: 'bladder', icon: '💧', title: 'Bladder Issues', desc: 'Advanced treatment for bladder cancer, overactive bladder, urinary incontinence and bladder stones.', tags: ['Bladder Cancer', 'Overactive Bladder', 'Urinary Incontinence'], gradient: 'gradient-blue' },
    { id: 5, anchor: 'stones', icon: '⚡', title: 'Stone Disease', desc: 'Complete stone management using ESWL, PCNL, ureteroscopy and RIRS for kidney & ureteric stones.', tags: ['PCNL', 'ESWL', 'URS / RIRS'], gradient: 'gradient-orange' },
    { id: 6, anchor: 'male-health', icon: '👨', title: 'Male Sexual Health', desc: 'Expert care for erectile dysfunction, male infertility, hypospadias, and andrology conditions.', tags: ['Erectile Dysfunction', 'Male Infertility', 'Varicocele'], gradient: 'gradient-teal' }
  ],
  procedures: [
    { id: 1, title: 'Robotic Radical Prostatectomy (RARP)', desc: 'Nerve-sparing da Vinci robotic removal of prostate gland for prostate cancer with superior continence & potency outcomes', category: 'robotic' },
    { id: 2, title: 'Robotic Radical Nephrectomy', desc: 'Robotic kidney removal for renal cell carcinoma with precision vascular control and lymph node dissection', category: 'robotic' },
    { id: 3, title: 'Robotic Partial Nephrectomy', desc: 'Kidney-sparing tumour excision using robotic precision for small and complex renal masses', category: 'robotic' },
    { id: 4, title: 'Robotic Radical Cystectomy', desc: 'Robotic bladder removal with intracorporeal neobladder or ileal conduit reconstruction for bladder cancer', category: 'robotic' },
    { id: 5, title: 'Robotic Pyeloplasty', desc: 'Robotic reconstruction of ureteropelvic junction (UPJ) obstruction causing hydronephrosis', category: 'robotic' },
    { id: 6, title: 'Robotic Adrenalectomy', desc: 'Da Vinci robotic removal of adrenal gland tumours with minimal blood loss and rapid recovery', category: 'robotic' },
    { id: 7, title: 'Robotic Ureteral Reconstruction', desc: 'Robotic ureteric reimplantation and stricture reconstruction for complex ureteral injuries', category: 'robotic' },
    { id: 8, title: 'Robotic Simple Prostatectomy', desc: 'Minimally invasive robotic enucleation for very large benign prostatic hyperplasia (BPH) glands', category: 'robotic' },
    { id: 9, title: 'Laparoscopic Simple & Radical Nephrectomy', desc: 'Keyhole laparoscopic kidney removal for non-functioning kidneys or renal cancer', category: 'laparoscopic' },
    { id: 10, title: 'Laparoscopic Partial Nephrectomy', desc: 'Minimally invasive nephron-sparing removal of kidney tumours via small keyhole incisions', category: 'laparoscopic' },
    { id: 11, title: 'Laparoscopic Pyeloplasty', desc: 'Keyhole reconstructive repair of UPJ obstruction to restore normal kidney drainage', category: 'laparoscopic' },
    { id: 12, title: 'Laparoscopic Adrenalectomy', desc: 'Minimally invasive laparoscopic adrenal gland removal for adrenal tumours and endocrine disorders', category: 'laparoscopic' },
    { id: 13, title: 'Laparoscopic Ureterolithotomy & Pyelolithotomy', desc: 'Keyhole stone removal for large, impacted ureteric or renal pelvic stones', category: 'laparoscopic' },
    { id: 14, title: 'Laparoscopic Renal Cyst Decortication', desc: 'Minimally invasive keyhole unroofing of large symptomatic or complex renal cysts', category: 'laparoscopic' },
    { id: 15, title: 'Laparoscopic Donor Nephrectomy', desc: 'Safe, minimally invasive kidney retrieval for live-donor renal transplantation', category: 'laparoscopic' },
    { id: 16, title: 'Laparoscopic Ureteric Reimplantation & VVF Repair', desc: 'Keyhole reconstructive repair of lower ureteric strictures and vesicovaginal fistula', category: 'laparoscopic' },
    { id: 17, title: 'Laparoscopic Varicocelectomy & Orchidopexy', desc: 'Minimally invasive laparoscopic treatment of varicocele and undescended testis', category: 'laparoscopic' },
    { id: 18, title: 'PCNL & Mini-PCNL', desc: 'Standard and miniaturised percutaneous nephrolithotomy for large and complex kidney stones', category: 'endoscopic' },
    { id: 19, title: 'URS & RIRS', desc: 'Semirigid ureteroscopy and flexible retrograde intrarenal laser surgery for ureteric and kidney stones', category: 'endoscopic' },
    { id: 20, title: 'TURP & HoLEP', desc: 'Bipolar transurethral resection and holmium laser enucleation of prostate for BPH', category: 'endoscopic' },
    { id: 21, title: 'Cystoscopy & TURBT', desc: 'Diagnostic video cystoscopy and endoscopic resection of bladder tumours', category: 'endoscopic' },
    { id: 22, title: 'Optical Internal Urethrotomy (OIU / VIU)', desc: 'Endoscopic cold-knife or laser incision of short urethral strictures', category: 'endoscopic' },
    { id: 23, title: 'Cystolitholapaxy', desc: 'Endoscopic laser or pneumatic fragmentation and removal of bladder stones without incision', category: 'endoscopic' },
    { id: 24, title: 'DJ Stenting & Endopyelotomy', desc: 'Ureteric stent placement/exchange and endoscopic incision for ureteral/UPJ narrowing', category: 'endoscopic' },
    { id: 25, title: 'Bladder Neck Incision (BNI)', desc: 'Endoscopic relief of bladder neck obstruction in younger men and small prostates', category: 'endoscopic' },
    { id: 26, title: 'Microsurgical Varicocelectomy', desc: 'High-magnification subinguinal varicocele repair preserving arteries and lymphatics to improve fertility', category: 'microsurgical' },
    { id: 27, title: 'Microsurgical Vasovasostomy & Vasoepididymostomy', desc: 'Precision microsurgical reconstruction for obstructive azoospermia and male fertility restoration', category: 'microsurgical' },
    { id: 28, title: 'Micro-TESE', desc: 'Operating microscope-guided testicular sperm extraction for non-obstructive azoospermia', category: 'microsurgical' },
    { id: 29, title: 'Microsurgical Spermatic Cord Denervation', desc: 'Targeted microsurgical nerve-sparing relief for chronic refractory scrotal/testicular pain', category: 'microsurgical' },
    { id: 30, title: 'Microsurgical Urethroplasty & Urethral Reconstruction', desc: 'High-magnification buccal mucosal graft and anastomotic repair for complex urethral strictures', category: 'microsurgical' },
    { id: 31, title: 'TRUS-Guided Prostate Biopsy', desc: 'Transrectal ultrasound-guided targeted prostate biopsy for prostate cancer diagnosis', category: 'ultrasound-guided' },
    { id: 32, title: 'Ultrasound-Guided PCNL / PCN', desc: 'Radiation-free precision percutaneous renal puncture for stone surgery and nephrostomy tube placement', category: 'ultrasound-guided' },
    { id: 33, title: 'USG-Guided Suprapubic Cystostomy (SPC)', desc: 'Safe real-time ultrasound-guided suprapubic bladder drainage catheter placement', category: 'ultrasound-guided' },
    { id: 34, title: 'USG-Guided Renal Cyst Aspiration & Sclerotherapy', desc: 'Minimally invasive ultrasound-guided drainage and ablation of painful renal cysts', category: 'ultrasound-guided' },
    { id: 35, title: 'TRUS-Guided Prostatic & Pelvic Abscess Drainage', desc: 'Precision ultrasound-guided aspiration and drainage of prostatic or perirenal collections', category: 'ultrasound-guided' },
    { id: 36, title: 'Rezūm Water Vapour Therapy', desc: 'Minimally invasive water vapour steam ablation for enlarged prostate (BPH) preserving sexual & ejaculatory function', category: 'advanced-technology' },
    { id: 37, title: 'UroLift System', desc: 'Minimally invasive prostatic urethral lift using tiny implants without tissue cutting or thermal ablation', category: 'advanced-technology' },
    { id: 38, title: 'HIVEC Therapy', desc: 'Hyperthermic Intravesical Chemotherapy — heated recirculating intravesical chemotherapy for non-muscle-invasive bladder cancer', category: 'advanced-technology' },
    { id: 39, title: 'Advanced Laser Procedures', desc: 'High-power Holmium (HoLEP) & Thulium Fiber Laser (TFL) precision surgery for enlarged prostate, stones & urological tumours', category: 'advanced-technology' },
    { id: 40, title: 'Penile Implant (Penile Prosthesis)', desc: 'Inflatable & malleable penile prosthesis implantation for severe refractory erectile dysfunction with natural function', category: 'advanced-technology' },
    { id: 41, title: 'Penile Curvature Procedure (Peyronie\'s Repair)', desc: 'Surgical correction of penile curvature (tunical plication, plaque incision & grafting) for Peyronie\'s disease', category: 'advanced-technology' }
  ],
  achievements: [
    { id: 1, icon: '🏆', title: 'MCh Super-Specialty', desc: 'Highest postgraduate qualification in Urology — MCh (Urology & Robotic Surgery)' },
    { id: 2, icon: '🤖', title: 'Robotic Surgery Director', desc: 'Director – Urology at Max Superspecialty Hospital, Mohali — pioneering da Vinci robotic urological surgery in the Tricity region' },
    { id: 3, icon: '📚', title: 'Publications & Research', desc: 'Multiple peer-reviewed publications in national & international urology journals' },
    { id: 4, icon: '🎤', title: 'Conference Speaker', desc: 'Invited faculty at national urology conferences and workshops on robotic surgery, advanced endourology & andrology' },
    { id: 5, icon: '🌟', title: '14000+ Surgeries', desc: 'Successfully performed over 14,000 urological procedures across 21+ years of clinical excellence' },
    { id: 6, icon: '🏥', title: 'Max Superspecialty Hospital', desc: 'Director – Urology at Max Superspecialty Hospital, Mohali — NABH & NABL accredited centre of excellence' }
  ],
  testimonials: [
    { id: 1, initials: 'RS', name: 'Rajinder Singh', role: 'Robotic Prostatectomy Patient', stars: 5, text: 'Dr. Ahuja performed my robotic prostatectomy flawlessly. Within 2 days I was home and recovering. His expertise in robotic surgery is world-class. Truly grateful.' },
    { id: 2, initials: 'PK', name: 'Parveen Kumar', role: 'PCNL Stone Surgery Patient', stars: 5, text: 'Had a 15mm kidney stone that was removed by PCNL. Zero complications, minimal pain, and I was completely stone-free. Dr. Ahuja\'s skill and calm demeanor gave me confidence.' },
    { id: 3, initials: 'AP', name: 'Anita Puri', role: "Patient's Daughter, Bladder Cancer", stars: 5, text: 'My father had bladder cancer surgery done robotically. The recovery was amazing — he was walking the next day! Dr. Ahuja and his team were outstanding in every way.' },
    { id: 4, initials: 'GS', name: 'Gurpreet Singh', role: 'HoLEP Prostate Patient, Ludhiana', stars: 5, text: 'I had severe BPH with complete urinary retention. HoLEP procedure done by Dr. Ahuja changed my life. No more catheter, no more suffering. Simply the best urologist in Punjab.' },
    { id: 5, initials: 'MV', name: 'Mohan Verma', role: 'Robotic Kidney Cancer Patient', stars: 5, text: 'Came with kidney cancer, left with peace of mind after robotic partial nephrectomy. Dr. Ahuja saved my kidney and my life. His team is extremely professional and caring.' }
  ],
  faq: [
    { id: 1, q: 'What is the advantage of robotic surgery over open surgery?', a: 'Robotic surgery offers 10× magnification, tremor-free precision, smaller incisions, significantly less blood loss, reduced post-operative pain, shorter hospital stay (1–2 days vs 5–7 days), faster return to normal activities (2–3 weeks vs 6–8 weeks), and better functional outcomes.' },
    { id: 2, q: 'How do I get an appointment with Dr. Ahuja?', a: 'You can book an appointment online using our Google Calendar appointment schedule in the Appointment section on this page, by calling our helpline 0172-5212000, sending a WhatsApp message to 7814959215, or visiting Max Superspecialty Hospital, Mohali / Ahuja Diagnostic Centre & Kidney Care Clinic, Kharar OPD. Same-day and urgent consultations are available.' },
    { id: 3, q: 'Is robotic surgery more expensive than conventional surgery?', a: 'While initial costs may be slightly higher, robotic surgery often results in shorter hospital stays, fewer complications, and faster recovery — making it cost-effective overall. Most major health insurance plans cover robotic urological surgeries.' },
    { id: 4, q: 'What is the treatment for kidney stones?', a: 'Treatment depends on stone size and location. Small stones (<5mm) may pass naturally with hydration. For larger stones, options include ESWL, ureteroscopy (URS/RIRS) for ureteric stones, or PCNL for large kidney stones.' },
    { id: 5, q: 'Can prostate enlargement (BPH) be treated without open surgery?', a: 'Yes. Dr. Ahuja offers TURP (transurethral resection of prostate) and HoLEP (holmium laser enucleation) — both endoscopic procedures requiring no external incision.' },
    { id: 6, q: 'Do you offer second opinions for urology cases?', a: 'Yes, Dr. Ahuja is happy to provide a second opinion for complex urological cases including kidney cancer, prostate cancer, bladder cancer, or complicated stone disease.' }
  ],
  contact: {
    hospital: 'Max Superspecialty Hospital, Mohali',
    addr1: 'Chandigarh Rd, near Civil Hospital, Phase 6',
    addr2: 'Sahibzada Ajit Singh Nagar (Mohali) – 160055',
    state: 'Punjab, India',
    clinic2Name: 'Ahuja Diagnostic Centre & Kidney Care Clinic',
    clinic2Addr: 'SCO 9, Opposite Gulmohar Complex, NH21 (Near Auston Gym), Desumajra, Sector 126, Kharar, Punjab 140301',
    clinic2Phone: '9056177788',
    opdDays: 'Mon – Sat',
    opdHours: '9:00 AM – 5:00 PM',
    emergency: 'Emergency: 24×7 Available',
    phone1: '0172-5212000',
    phone2: '+91 78149 59215',
    wa: '917814959215',
    email: 'contact@drmanishahuja.com',
    website: 'www.drmanishahuja.com',
    bookingUrl: 'https://calendar.app.google/mxPdqcNZrv83dyRo8',
    clinic2BookingUrl: 'https://calendar.app.google/vHR2KVxAexLZpnKWA',
    fb: 'https://www.facebook.com/share/1M2RHvUx8v/?mibextid=wwXIfr',
    ig: 'https://www.instagram.com/drmanishahuja?avpt=MXZzNDd5NGJ0OXJmcg%3D%3D&utm_source=qr',
    yt: 'https://youtube.com/@drmanishahuja7664?si=NBCgMio97PUS_Dsb'
  }
};

// ===== STATE =====
let siteData = {};
let appointments = [];
let currentSection = 'dashboard';
let modalCallback = null;
let editIndex = null;
let tempImages = {};
let loadedSections = {};
let previewWindowRef = null;

// ===== SYNC CHANNEL (Cross-tab & postMessage) =====
const syncChannel = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('drAhujaSync') : null;

if (syncChannel) {
  syncChannel.onmessage = e => {
    if (e.data && e.data.type === 'DR_AHUJA_NEW_APPT' && e.data.appointment) {
      upsertAppointment(e.data.appointment, true);
    }
  };
}

window.addEventListener('storage', e => {
  if (!e || e.key === 'drAhujaAppointments') {
    loadAppointmentsFromStorage();
    refreshDashboard();
    if (currentSection === 'appointments') renderAppointments();
  }
});

window.addEventListener('focus', () => {
  loadAppointmentsFromStorage();
  refreshDashboard();
  if (currentSection === 'appointments') renderAppointments();
});

function getFullSyncPayload() {
  let colors = null;
  let seo = null;
  try { colors = JSON.parse(getStorage('drAhujaColors') || 'null'); } catch (e) {}
  try { seo = JSON.parse(getStorage('drAhujaSEO') || 'null'); } catch (e) {}
  return {
    siteData,
    colors: colors || siteData.colors || null,
    seo: seo || siteData.seo || null,
    doctorPhoto: getStorage('drAhujaDoctorPhoto') || null,
    logo: getStorage('drAhujaLogo') || null,
    davinci: getStorage('drAhujaDaVinci') || null
  };
}

function broadcastSync() {
  const payload = getFullSyncPayload();
  if (syncChannel) {
    try { syncChannel.postMessage({ type: 'DR_AHUJA_SYNC', payload }); } catch (e) {}
  }
  if (previewWindowRef && !previewWindowRef.closed) {
    try { previewWindowRef.postMessage({ type: 'DR_AHUJA_SYNC', payload }, '*'); } catch (e) {}
  }
}

window.addEventListener('message', e => {
  if (e.data && e.data.type === 'DR_AHUJA_REQUEST_SYNC' && e.source) {
    try {
      e.source.postMessage({ type: 'DR_AHUJA_SYNC', payload: getFullSyncPayload() }, '*');
    } catch (err) {}
  } else if (e.data && e.data.type === 'DR_AHUJA_NEW_APPT' && e.data.appointment) {
    upsertAppointment(e.data.appointment, true);
  }
});

// ===== SAFE STORAGE =====
const memoryStore = {};
function getStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return memoryStore[key] || null;
  }
}
function setStorage(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    memoryStore[key] = String(value);
    console.warn('localStorage write failed for', key, e);
    if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
      toast('⚠️ Browser storage is full! Try using a smaller image or click Repair Data.', 'error');
    }
    return false;
  }
}
function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    delete memoryStore[key];
  }
}

let _adminBooted = false;
function init() {
  loadData();
  applySavedAdminImages();
  refreshDashboard();
  _adminBooted = true;
  const fab = document.getElementById('fabPublish');
  if (fab) fab.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  if (isAuthenticated()) {
    unlockAdminPanel();
  } else {
    lockAdminPanel();
  }
});

function loadData() {
  const baseDefaults = (window.DR_AHUJA_DATA)
    ? JSON.parse(JSON.stringify(window.DR_AHUJA_DATA))
    : JSON.parse(JSON.stringify(DEFAULTS));
  const saved = getStorage('drAhujaSiteData');

  let useSaved = false;
  let parsedSaved = null;
  if (saved) {
    try {
      parsedSaved = JSON.parse(saved);
      const savedTs = parsedSaved._updatedAt || 0;
      const fileTs = baseDefaults._updatedAt || 0;
      // Use saved localStorage only if it's at least as recent as site-data.js
      if (parsedSaved && typeof parsedSaved === 'object' && savedTs >= fileTs) {
        useSaved = true;
      }
    } catch (e) {
      useSaved = false;
    }
  }

  if (useSaved && parsedSaved) {
    siteData = { ...JSON.parse(JSON.stringify(DEFAULTS)), ...baseDefaults };
    for (const key of Object.keys(parsedSaved)) {
      const val = parsedSaved[key];
      if (val !== null && val !== undefined && !(Array.isArray(val) && val.length === 0)) {
        siteData[key] = val;
      }
    }
    ['hero', 'about', 'contact'].forEach(k => {
      const defSection = baseDefaults[k] || DEFAULTS[k] || {};
      if (parsedSaved[k] && typeof parsedSaved[k] === 'object') {
        siteData[k] = { ...defSection, ...parsedSaved[k] };
      } else {
        siteData[k] = { ...defSection };
      }
    });
    ['specialities', 'procedures', 'achievements', 'testimonials', 'faq'].forEach(k => {
      if (Array.isArray(parsedSaved[k]) && parsedSaved[k].length > 0) {
        siteData[k] = parsedSaved[k];
      } else {
        siteData[k] = baseDefaults[k] || DEFAULTS[k] || [];
      }
    });
  } else {
    siteData = { ...JSON.parse(JSON.stringify(DEFAULTS)), ...baseDefaults };
    ['hero', 'about', 'contact'].forEach(k => {
      siteData[k] = { ...(DEFAULTS[k] || {}), ...(baseDefaults[k] || {}) };
    });
    // Seed localStorage sub-keys if exported inside site-data.js
    if (siteData.colors) setStorage('drAhujaColors', JSON.stringify(siteData.colors));
    if (siteData.seo) setStorage('drAhujaSEO', JSON.stringify(siteData.seo));
  }

  // Automatic migration if older Fortis or placeholder data exists
  if (siteData.about && siteData.about.hospital && siteData.about.hospital.includes('Fortis')) {
    siteData.about.hospital = 'Max Superspecialty Hospital, Mohali';
    siteData.about.intro = DEFAULTS.about.intro;
  }
  if (siteData.contact && (siteData.contact.hospital?.includes('Fortis') || siteData.contact.phone1?.includes('4692222') || !siteData.contact.phone1 || siteData.contact.phone1.includes('XXXXX'))) {
    siteData.contact = { ...DEFAULTS.contact };
  }
  if (siteData.contact && siteData.contact.clinic2Name === 'Ahuja Diagnostic Centre') {
    siteData.contact.clinic2Name = DEFAULTS.contact.clinic2Name;
  }
  if (siteData.contact && siteData.contact.clinic2Addr && siteData.contact.clinic2Addr.includes('Sector 123')) {
    siteData.contact.clinic2Addr = siteData.contact.clinic2Addr.replace(/Sector 123/g, 'Sector 126');
  }
  if (siteData.contact && (!siteData.contact.bookingUrl || siteData.contact.bookingUrl === 'https://calendar.app.google/pEAP6hYr2eLYeUj47')) {
    siteData.contact.bookingUrl = DEFAULTS.contact.bookingUrl;
  }
  if (siteData.contact && (!siteData.contact.clinic2BookingUrl || siteData.contact.clinic2BookingUrl === 'https://calendar.app.google/8qHkwBWcFi6VQJq79')) {
    siteData.contact.clinic2BookingUrl = DEFAULTS.contact.clinic2BookingUrl;
  }
  if (siteData.contact) {
    if (!siteData.contact.fb || siteData.contact.fb === '#') siteData.contact.fb = DEFAULTS.contact.fb;
    if (!siteData.contact.ig || siteData.contact.ig === '#') siteData.contact.ig = DEFAULTS.contact.ig;
    if (!siteData.contact.yt || siteData.contact.yt === '#') siteData.contact.yt = DEFAULTS.contact.yt;
  }
  if (Array.isArray(siteData.faq)) {
    siteData.faq = siteData.faq.map(f => {
      if (f.a && f.a.includes('filling the contact form on this page')) {
        return { ...f, a: DEFAULTS.faq[1].a };
      }
      return f;
    });
  }
  if (!siteData._updatedAt) {
    siteData._updatedAt = baseDefaults._updatedAt || Date.now();
  }

  setStorage('drAhujaSiteData', JSON.stringify(siteData));

  try {
    const savedAppts = getStorage('drAhujaAppointments');
    appointments = savedAppts ? JSON.parse(savedAppts) : [];
  } catch (e) {
    appointments = [];
  }
}

function applySavedAdminImages() {
  const savedDoctor = getStorage('drAhujaDoctorPhoto');
  if (savedDoctor) {
    document.querySelectorAll('.sb-logo, .sb-doctor-photo, .dash-hero-photo, .topbar-user img').forEach(img => {
      img.src = savedDoctor;
    });
  }
}

function persistSiteData() {
  siteData._updatedAt = Date.now();
  const ok = setStorage('drAhujaSiteData', JSON.stringify(siteData));
  showSaveStatus(ok);
  broadcastSync();
  return ok;
}

function collectAllFormData() {
  if (!siteData) siteData = {};
  if (!siteData.hero) siteData.hero = {};
  if (!siteData.about) siteData.about = {};
  if (!siteData.contact) siteData.contact = {};

  if (loadedSections.hero) _collectHeroFromForm();
  if (loadedSections.about) _collectAboutFromForm();
  if (loadedSections.contact) _collectContactFromForm();
  if (loadedSections.seo) _collectSEOFromForm();
  if (loadedSections.images) _collectColorsFromForm();
}

function saveData() {
  collectAllFormData();
  return persistSiteData();
}

function showSaveStatus(ok = true) {
  const el = document.getElementById('saveStatus');
  if (!el) return;
  if (!ok) {
    el.textContent = '⚠️ Storage Full';
    el.style.color = '#ef4444';
    return;
  }
  el.textContent = '✓ Saved!';
  el.style.color = '#22c55e';
  clearTimeout(window._saveTimer);
  window._saveTimer = setTimeout(() => {
    el.textContent = 'All changes saved';
    el.style.color = '';
  }, 2500);
}

// ===== LOGIN & AUTHENTICATION =====
let _sessionAuth = false;
function getCredentials() {
  const saved = getStorage('drAhujaCredentials');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.user && parsed.pass) {
        if (parsed.user === 'admin' && parsed.pass === 'admin123') {
          return DEFAULTS.credentials;
        }
        return parsed;
      }
    } catch (e) {}
  }
  return DEFAULTS.credentials;
}

function isAuthenticated() {
  if (_sessionAuth) return true;
  try {
    return sessionStorage.getItem('drAhujaAdminAuth') === '1';
  } catch (e) {
    return false;
  }
}

function setAuthState(authed) {
  _sessionAuth = !!authed;
  try {
    if (authed) sessionStorage.setItem('drAhujaAdminAuth', '1');
    else sessionStorage.removeItem('drAhujaAdminAuth');
  } catch (e) {}
}

function unlockAdminPanel() {
  const ls = document.getElementById('loginScreen');
  if (ls) ls.style.display = 'none';
  const panel = document.getElementById('adminPanel');
  if (panel) panel.style.display = 'flex';
  const err = document.getElementById('loginError');
  if (err) err.textContent = '';
  const lp = document.getElementById('loginPass');
  if (lp) lp.value = '';
  if (!_adminBooted) init();
  else {
    const fab = document.getElementById('fabPublish');
    if (fab) fab.style.display = 'flex';
  }
  showSection('dashboard');
}

function lockAdminPanel() {
  setAuthState(false);
  const panel = document.getElementById('adminPanel');
  if (panel) panel.style.display = 'none';
  const fab = document.getElementById('fabPublish');
  if (fab) fab.style.display = 'none';
  const ls = document.getElementById('loginScreen');
  if (ls) ls.style.display = 'flex';
  const err = document.getElementById('loginError');
  if (err) err.textContent = '';
  const lp = document.getElementById('loginPass');
  if (lp) lp.value = '';
  const lu = document.getElementById('loginUser');
  if (lu) lu.focus();
}

function doLogin(event) {
  if (event && event.preventDefault) event.preventDefault();
  const userEl = document.getElementById('loginUser');
  const passEl = document.getElementById('loginPass');
  const errEl = document.getElementById('loginError');
  const user = userEl ? userEl.value.trim() : '';
  const pass = passEl ? passEl.value : '';
  const creds = getCredentials();

  if (user === creds.user && pass === creds.pass) {
    setAuthState(true);
    unlockAdminPanel();
    toast('✅ Welcome back to Admin Panel!', 'success');
  } else {
    if (errEl) errEl.textContent = '❌ Invalid username or password';
    if (passEl) {
      passEl.value = '';
      passEl.focus();
    }
    toast('❌ Incorrect username or password', 'error');
  }
  return false;
}

function resetPasswordToDefault() {
  removeStorage('drAhujaCredentials');
  toast('✅ Credentials reset to default user & password', 'success');
}

function doLogout() {
  if (window.EPrescriptionApp && window.EPrescriptionApp.lock) {
    window.EPrescriptionApp.lock();
  }
  lockAdminPanel();
  toast('🔒 Admin panel locked', 'info');
}

function togglePass() {
  const inp = document.getElementById('loginPass');
  if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
}

function changePassword() {
  const curr = document.getElementById('currPass').value;
  const nw = document.getElementById('newPass').value;
  const conf = document.getElementById('confirmPass').value;
  const newUser = document.getElementById('newUser').value.trim();
  const creds = { ...getCredentials() };

  if (curr !== creds.pass) { toast('❌ Current password incorrect', 'error'); return; }
  if (nw.length < 6) { toast('⚠️ Password must be at least 6 characters', 'warning'); return; }
  if (nw !== conf) { toast('❌ Passwords do not match', 'error'); return; }

  creds.pass = nw;
  if (newUser) creds.user = newUser;
  setStorage('drAhujaCredentials', JSON.stringify(creds));
  document.getElementById('currPass').value = '';
  document.getElementById('newPass').value = '';
  document.getElementById('confirmPass').value = '';
  document.getElementById('newUser').value = '';
  toast('✅ Credentials updated successfully!', 'success');
}

// ===== NAVIGATION =====
function showSection(name) {
  // Save current section ONLY if its form inputs were loaded
  const sectionSavers = { hero: saveHeroSilent, about: saveAboutSilent, contact: saveContactSilent, seo: saveSEOSilent };
  if (sectionSavers[currentSection]) sectionSavers[currentSection]();

  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const targetSec = document.getElementById('section-' + name);
  if (targetSec) targetSec.classList.add('active');
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');
  currentSection = name;
  const bc = document.getElementById('breadcrumb');
  if (bc) bc.textContent = navEl ? navEl.textContent.trim() : name;

  const loaders = {
    hero: loadHeroForm,
    about: loadAboutForm,
    contact: loadContactForm,
    specialities: renderSpecialities,
    procedures: renderProcedures,
    achievements: renderAchievements,
    testimonials: renderTestimonials,
    faq: renderFAQ,
    appointments: renderAppointments,
    eprescription: loadEPrescriptionSection,
    images: loadImagesForm,
    dashboard: refreshDashboard,
    seo: loadSEOForm
  };
  if (loaders[name]) loaders[name]();

  if (window.innerWidth < 768) {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
  }
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const main = document.getElementById('adminMain');
  if (window.innerWidth < 768) {
    sb.classList.toggle('open');
  } else {
    sb.classList.toggle('collapsed');
    main.classList.toggle('expanded');
  }
}

// ===== DASHBOARD =====
function refreshDashboard() {
  loadAppointmentsFromStorage();
  document.getElementById('dashAppts').textContent = appointments.length;
  document.getElementById('dashTestis').textContent = (siteData.testimonials || []).length;
  document.getElementById('dashSpecs').textContent = (siteData.specialities || []).length;
  document.getElementById('dashFaqs').textContent = (siteData.faq || []).length;
  const badge = document.getElementById('apptBadge');
  if (badge) {
    badge.textContent = appointments.length;
    badge.style.display = appointments.length > 0 ? 'inline-block' : 'none';
  }
  const wrap = document.getElementById('dashRecentAppts');
  if (!wrap) return;
  if (appointments.length === 0) {
    wrap.innerHTML = '<div class="empty-state">No appointments yet</div>';
  } else {
    wrap.innerHTML = appointments.slice(-3).reverse().map(a =>
      `<div onclick="showSection('appointments')" style="padding:10px 4px;border-bottom:1px solid #f1f5f9;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <div style="font-size:14px;font-weight:700;color:#0c1a2e;">${esc(a.name)}</div>
          <div style="font-size:12px;color:#64748b;">${esc(a.concern)} · ${esc(a.phone)}</div>
        </div>
        <span class="${a.type === 'video' ? 'badge-video' : 'badge-inperson'}">${esc(a.status || 'Pending')}</span>
      </div>`
    ).join('');
  }
}

// ===== HERO =====
function loadHeroForm() {
  const h = siteData.hero || DEFAULTS.hero;
  setValue('heroLine1', h.line1);
  setValue('heroLine2', h.line2);
  setValue('heroLine3', h.line3);
  setValue('heroSubtitle', h.subtitle);
  setValue('heroBadge', h.badge);
  setValue('heroBtn1', h.btn1);
  setValue('heroBtn2', h.btn2);
  setValue('statYears', h.statYears);
  setValue('statSurgeries', h.statSurgeries);
  setValue('statReviews', h.statReviews);
  setValue('statRoboticLabel', h.statRoboticLabel);
  loadedSections.hero = true;
}

function _collectHeroFromForm() {
  if (!loadedSections.hero) return;
  siteData.hero = {
    line1: getValue('heroLine1'),
    line2: getValue('heroLine2'),
    line3: getValue('heroLine3'),
    subtitle: getValue('heroSubtitle'),
    badge: getValue('heroBadge'),
    btn1: getValue('heroBtn1'),
    btn2: getValue('heroBtn2'),
    statYears: parseInt(getValue('statYears'), 10) || 0,
    statSurgeries: parseInt(getValue('statSurgeries'), 10) || 0,
    statReviews: parseInt(getValue('statReviews'), 10) || 0,
    statRoboticLabel: getValue('statRoboticLabel')
  };
}

function saveHeroSilent() {
  if (!loadedSections.hero) return;
  _collectHeroFromForm();
  persistSiteData();
}

function saveHero() {
  loadedSections.hero = true;
  _collectHeroFromForm();
  if (persistSiteData()) {
    toast('✅ Hero section saved! Click 🚀 Publish to Site to view changes.', 'success');
  }
}

// ===== ABOUT =====
function loadAboutForm() {
  const a = siteData.about || DEFAULTS.about;
  setValue('doctorName', a.doctorName);
  setValue('doctorYears', a.doctorYears);
  setValue('aboutIntro', a.intro);
  setValue('aboutDesc', a.desc);
  setValue('hospitalName', a.hospital);
  renderQuals();
  loadedSections.about = true;
}

function _collectAboutFromForm() {
  if (!loadedSections.about) return;
  siteData.about.doctorName = getValue('doctorName');
  siteData.about.doctorYears = getValue('doctorYears');
  siteData.about.intro = getValue('aboutIntro');
  siteData.about.desc = getValue('aboutDesc');
  siteData.about.hospital = getValue('hospitalName');
  const quals = [];
  document.querySelectorAll('.qual-editor').forEach(q => {
    const icon = q.querySelector('.qual-icon-inp')?.value.trim() || '🎓';
    const degree = q.querySelector('.qual-degree-inp')?.value.trim() || '';
    const inst = q.querySelector('.qual-inst-inp')?.value.trim() || '';
    if (degree) quals.push({ icon, degree, institution: inst });
  });
  siteData.about.qualifications = quals;
}

function saveAboutSilent() {
  if (!loadedSections.about) return;
  _collectAboutFromForm();
  persistSiteData();
}

function saveAbout() {
  loadedSections.about = true;
  _collectAboutFromForm();
  if (persistSiteData()) {
    toast('✅ About section saved! Click 🚀 Publish to Site to view changes.', 'success');
  }
}

function renderQuals() {
  const container = document.getElementById('qualsList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.about.qualifications || []).forEach((q, i) => {
    container.appendChild(createQualEditor(q, i));
  });
}

function createQualEditor(q, i) {
  const div = document.createElement('div');
  div.className = 'qual-editor';
  div.innerHTML = `
    <div class="qual-editor-head">
      <div class="qual-editor-title">Qualification ${i + 1}</div>
      <button class="delete-btn" onclick="removeQual(this)">✕ Remove</button>
    </div>
    <div class="form-row">
      <div class="form-group" style="flex:0 0 60px;">
        <label>Icon</label>
        <input class="qual-icon-inp" type="text" value="${esc(q.icon)}" placeholder="🎓"/>
      </div>
      <div class="form-group" style="flex:1;">
        <label>Degree</label>
        <input class="qual-degree-inp" type="text" value="${esc(q.degree)}" placeholder="MBBS"/>
      </div>
    </div>
    <div class="form-group">
      <label>Institution / Description</label>
      <input class="qual-inst-inp" type="text" value="${esc(q.institution)}" placeholder="Medical Graduate"/>
    </div>`;
  return div;
}

function addQual() {
  if (!siteData.about.qualifications) siteData.about.qualifications = [];
  siteData.about.qualifications.push({ icon: '🎓', degree: '', institution: '' });
  renderQuals();
  toast('➕ Qualification added — fill details & click Save Qualifications', 'success');
}

function removeQual(btn) {
  btn.closest('.qual-editor').remove();
  _collectAboutFromForm();
  persistSiteData();
  toast('🗑️ Qualification removed', 'warning');
}

// ===== SPECIALITIES =====
function renderSpecialities() {
  const container = document.getElementById('specsList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.specialities || []).forEach((s, i) => {
    container.appendChild(createSpecCard(s, i));
  });
}

function createSpecCard(s, i) {
  const div = document.createElement('div');
  div.className = 'item-card';
  div.innerHTML = `
    <div class="item-card-head">
      <div class="item-card-icon">${esc(s.icon)}</div>
      <div class="item-card-title">${esc(s.title)}</div>
    </div>
    <div class="item-card-desc">${esc(s.desc)}</div>
    <div class="item-card-tags">${(s.tags || []).map(t => `<span class="item-tag">${esc(t)}</span>`).join('')}</div>
    <div class="item-card-actions">
      <button class="edit-btn" onclick="editSpeciality(${i})">✏️ Edit</button>
      <button class="delete-btn" onclick="deleteSpeciality(${i})">🗑️ Delete</button>
    </div>`;
  return div;
}

function addSpeciality() {
  openSpecialityModal(-1, { id: Date.now(), icon: '⭐', title: '', desc: '', tags: [], gradient: 'gradient-blue' });
}

function editSpeciality(i) {
  openSpecialityModal(i, siteData.specialities[i]);
}

function openSpecialityModal(i, s) {
  editIndex = i;
  const isNew = i === -1;
  openModal(isNew ? 'Add New Speciality' : 'Edit Speciality', `
    <div class="form-row">
      <div class="form-group" style="flex:0 0 70px;">
        <label>Icon</label>
        <input id="mSpecIcon" type="text" value="${esc(s.icon)}" placeholder="🔬"/>
      </div>
      <div class="form-group" style="flex:1;">
        <label>Title</label>
        <input id="mSpecTitle" type="text" value="${esc(s.title)}" placeholder="Speciality name"/>
      </div>
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea id="mSpecDesc" rows="3" placeholder="Describe this speciality...">${esc(s.desc)}</textarea>
    </div>
    <div class="form-group">
      <label>Tags (comma-separated)</label>
      <input id="mSpecTags" type="text" value="${esc((s.tags || []).join(', '))}" placeholder="Tag 1, Tag 2, Tag 3"/>
    </div>
    <div class="form-group">
      <label>Color Theme</label>
      <select id="mSpecGradient">
        <option value="gradient-blue" ${s.gradient === 'gradient-blue' ? 'selected' : ''}>Blue</option>
        <option value="gradient-teal" ${s.gradient === 'gradient-teal' ? 'selected' : ''}>Teal</option>
        <option value="gradient-purple" ${s.gradient === 'gradient-purple' ? 'selected' : ''}>Purple</option>
        <option value="gradient-orange" ${s.gradient === 'gradient-orange' ? 'selected' : ''}>Orange</option>
      </select>
    </div>`, () => {
    const title = getValue('mSpecTitle');
    if (!title) { toast('⚠️ Please enter a title', 'warning'); return false; }
    const item = {
      ...s,
      icon: getValue('mSpecIcon') || '🔬',
      title,
      desc: getValue('mSpecDesc'),
      tags: getValue('mSpecTags').split(',').map(t => t.trim()).filter(Boolean),
      gradient: getValue('mSpecGradient') || 'gradient-blue'
    };
    if (isNew) siteData.specialities.push(item);
    else siteData.specialities[editIndex] = item;
    saveData();
    renderSpecialities();
    refreshDashboard();
    toast(isNew ? '✅ Speciality added!' : '✅ Speciality updated!', 'success');
  });
}

function deleteSpeciality(i) {
  if (!confirm('Delete this speciality?')) return;
  siteData.specialities.splice(i, 1);
  saveData();
  renderSpecialities();
  refreshDashboard();
  toast('🗑️ Speciality deleted', 'warning');
}

// ===== PROCEDURES =====
function renderProcedures() {
  const container = document.getElementById('procsList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.procedures || []).forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'item-card';
    const catColors = { robotic: '#8b5cf6', laparoscopic: '#0ea5e9', endoscopic: '#0d9488', microsurgical: '#b45309', 'ultrasound-guided': '#0369a1', 'advanced-technology': '#be123c' };
    const rgbMap = { robotic: '139,92,246', laparoscopic: '14,165,233', endoscopic: '13,148,136', microsurgical: '245,158,11', 'ultrasound-guided': '2,132,199', 'advanced-technology': '225,29,72' };
    const rgb = rgbMap[p.category] || '13,148,136';
    div.innerHTML = `
      <div class="item-card-head">
        <div class="item-card-title">${esc(p.title)}</div>
      </div>
      <div style="margin-bottom:8px;"><span class="item-tag" style="background:rgba(${rgb}, 0.1);color:${catColors[p.category] || '#0ea5e9'};">${esc(p.category)}</span></div>
      <div class="item-card-desc">${esc(p.desc)}</div>
      <div class="item-card-actions">
        <button class="edit-btn" onclick="editProcedure(${i})">✏️ Edit</button>
        <button class="delete-btn" onclick="deleteProcedure(${i})">🗑️ Delete</button>
      </div>`;
    container.appendChild(div);
  });
}

function addProcedure() {
  openProcedureModal(-1, { id: Date.now(), title: '', desc: '', category: 'robotic' });
}

function editProcedure(i) {
  openProcedureModal(i, siteData.procedures[i]);
}

function openProcedureModal(i, p) {
  editIndex = i;
  const isNew = i === -1;
  openModal(isNew ? 'Add Procedure' : 'Edit Procedure', `
    <div class="form-group">
      <label>Procedure Title</label>
      <input id="mProcTitle" type="text" value="${esc(p.title)}" placeholder="Procedure name"/>
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea id="mProcDesc" rows="3" placeholder="Brief description...">${esc(p.desc)}</textarea>
    </div>
    <div class="form-group">
      <label>Category</label>
      <select id="mProcCat">
        <option value="robotic" ${p.category === 'robotic' ? 'selected' : ''}>Robotic</option>
        <option value="laparoscopic" ${p.category === 'laparoscopic' ? 'selected' : ''}>Laparoscopic</option>
        <option value="endoscopic" ${p.category === 'endoscopic' ? 'selected' : ''}>Endoscopic</option>
        <option value="microsurgical" ${p.category === 'microsurgical' ? 'selected' : ''}>Microsurgical</option>
        <option value="ultrasound-guided" ${p.category === 'ultrasound-guided' ? 'selected' : ''}>Ultrasound Guided</option>
        <option value="advanced-technology" ${p.category === 'advanced-technology' ? 'selected' : ''}>Advanced Technology</option>
      </select>
    </div>`, () => {
    const title = getValue('mProcTitle');
    if (!title) { toast('⚠️ Please enter a procedure title', 'warning'); return false; }
    const item = { ...p, title, desc: getValue('mProcDesc'), category: getValue('mProcCat') };
    if (isNew) siteData.procedures.push(item);
    else siteData.procedures[editIndex] = item;
    saveData();
    renderProcedures();
    toast(isNew ? '✅ Procedure added!' : '✅ Procedure updated!', 'success');
  });
}

function deleteProcedure(i) {
  if (!confirm('Delete this procedure?')) return;
  siteData.procedures.splice(i, 1);
  saveData();
  renderProcedures();
  toast('🗑️ Procedure deleted', 'warning');
}

// ===== ACHIEVEMENTS =====
function renderAchievements() {
  const container = document.getElementById('achsList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.achievements || []).forEach((a, i) => {
    const div = document.createElement('div');
    div.className = 'item-card';
    div.innerHTML = `
      <div class="item-card-head">
        <div class="item-card-icon">${esc(a.icon)}</div>
        <div class="item-card-title">${esc(a.title)}</div>
      </div>
      <div class="item-card-desc">${esc(a.desc)}</div>
      <div class="item-card-actions">
        <button class="edit-btn" onclick="editAchievement(${i})">✏️ Edit</button>
        <button class="delete-btn" onclick="deleteAchievement(${i})">🗑️ Delete</button>
      </div>`;
    container.appendChild(div);
  });
}

function addAchievement() {
  openAchievementModal(-1, { id: Date.now(), icon: '🏆', title: '', desc: '' });
}

function editAchievement(i) {
  openAchievementModal(i, siteData.achievements[i]);
}

function openAchievementModal(i, a) {
  editIndex = i;
  const isNew = i === -1;
  openModal(isNew ? 'Add Achievement' : 'Edit Achievement', `
    <div class="form-row">
      <div class="form-group" style="flex:0 0 70px;"><label>Icon</label><input id="mAchIcon" type="text" value="${esc(a.icon)}"/></div>
      <div class="form-group" style="flex:1;"><label>Title</label><input id="mAchTitle" type="text" value="${esc(a.title)}" placeholder="Achievement title"/></div>
    </div>
    <div class="form-group"><label>Description</label><textarea id="mAchDesc" rows="3" placeholder="Details...">${esc(a.desc)}</textarea></div>`, () => {
    const title = getValue('mAchTitle');
    if (!title) { toast('⚠️ Please enter an achievement title', 'warning'); return false; }
    const item = { ...a, icon: getValue('mAchIcon') || '🏆', title, desc: getValue('mAchDesc') };
    if (isNew) siteData.achievements.push(item);
    else siteData.achievements[editIndex] = item;
    saveData();
    renderAchievements();
    toast(isNew ? '✅ Achievement added!' : '✅ Achievement updated!', 'success');
  });
}

function deleteAchievement(i) {
  if (!confirm('Delete this achievement?')) return;
  siteData.achievements.splice(i, 1);
  saveData();
  renderAchievements();
  toast('🗑️ Achievement deleted', 'warning');
}

// ===== TESTIMONIALS =====
function renderTestimonials() {
  const container = document.getElementById('testisList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.testimonials || []).forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'item-card';
    div.innerHTML = `
      <div class="item-card-head">
        <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#0ea5e9,#0d9488);color:white;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${esc(t.initials || '??')}</div>
        <div>
          <div class="item-card-title" style="font-size:14px;">${esc(t.name)}</div>
          <div style="font-size:12px;color:#64748b;">${esc(t.role)}</div>
        </div>
      </div>
      <div style="color:#fbbf24;margin-bottom:6px;">${'★'.repeat(t.stars || 5)}</div>
      <div class="item-card-desc">"${esc(t.text)}"</div>
      <div class="item-card-actions">
        <button class="edit-btn" onclick="editTestimonial(${i})">✏️ Edit</button>
        <button class="delete-btn" onclick="deleteTestimonial(${i})">🗑️ Delete</button>
      </div>`;
    container.appendChild(div);
  });
}

function addTestimonial() {
  openTestimonialModal(-1, { id: Date.now(), initials: '', name: '', role: '', stars: 5, text: '' });
}

function editTestimonial(i) {
  openTestimonialModal(i, siteData.testimonials[i]);
}

function openTestimonialModal(i, t) {
  editIndex = i;
  const isNew = i === -1;
  openModal(isNew ? 'Add Testimonial' : 'Edit Testimonial', `
    <div class="form-row">
      <div class="form-group"><label>Patient Name</label><input id="mTestiName" type="text" value="${esc(t.name)}" placeholder="Full Name"/></div>
      <div class="form-group"><label>Initials (2-3 chars)</label><input id="mTestiInit" type="text" value="${esc(t.initials)}" maxlength="3" placeholder="RS"/></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Role / Procedure</label><input id="mTestiRole" type="text" value="${esc(t.role)}" placeholder="Kidney Stone Patient"/></div>
      <div class="form-group"><label>Rating (1-5)</label><input id="mTestiStars" type="number" min="1" max="5" value="${t.stars || 5}"/></div>
    </div>
    <div class="form-group"><label>Review Text</label><textarea id="mTestiText" rows="4" placeholder="Patient review...">${esc(t.text)}</textarea></div>`, () => {
    const name = getValue('mTestiName');
    const text = getValue('mTestiText');
    if (!name || !text) { toast('⚠️ Please enter patient name and review text', 'warning'); return false; }
    const autoInit = name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'PT';
    const item = {
      ...t,
      name,
      initials: getValue('mTestiInit') || autoInit,
      role: getValue('mTestiRole') || 'Patient',
      stars: Math.min(5, Math.max(1, parseInt(getValue('mTestiStars'), 10) || 5)),
      text
    };
    if (isNew) siteData.testimonials.push(item);
    else siteData.testimonials[editIndex] = item;
    saveData();
    renderTestimonials();
    refreshDashboard();
    toast(isNew ? '✅ Testimonial added!' : '✅ Testimonial updated!', 'success');
  });
}

function deleteTestimonial(i) {
  if (!confirm('Delete this testimonial?')) return;
  siteData.testimonials.splice(i, 1);
  saveData();
  renderTestimonials();
  refreshDashboard();
  toast('🗑️ Testimonial deleted', 'warning');
}

// ===== FAQ =====
function renderFAQ() {
  const container = document.getElementById('faqList');
  if (!container) return;
  container.innerHTML = '';
  (siteData.faq || []).forEach((f, i) => {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.innerHTML = `
      <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#0ea5e9,#0d9488);color:white;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">${i + 1}</div>
      <div class="list-item-content">
        <div class="list-item-q">${esc(f.q)}</div>
        <div class="list-item-a">${esc(f.a)}</div>
      </div>
      <div class="list-item-actions">
        <button class="edit-btn" onclick="editFAQ(${i})">✏️</button>
        <button class="delete-btn" onclick="deleteFAQ(${i})">🗑️</button>
      </div>`;
    container.appendChild(div);
  });
}

function addFAQ() {
  openFAQModal(-1, { id: Date.now(), q: '', a: '' });
}

function editFAQ(i) {
  openFAQModal(i, siteData.faq[i]);
}

function openFAQModal(i, f) {
  editIndex = i;
  const isNew = i === -1;
  openModal(isNew ? 'Add FAQ' : 'Edit FAQ', `
    <div class="form-group"><label>Question</label><input id="mFaqQ" type="text" value="${esc(f.q)}" placeholder="Enter question..."/></div>
    <div class="form-group"><label>Answer</label><textarea id="mFaqA" rows="5" placeholder="Enter answer...">${esc(f.a)}</textarea></div>`, () => {
    const q = getValue('mFaqQ');
    const a = getValue('mFaqA');
    if (!q || !a) { toast('⚠️ Please enter both question and answer', 'warning'); return false; }
    const item = { ...f, q, a };
    if (isNew) siteData.faq.push(item);
    else siteData.faq[editIndex] = item;
    saveData();
    renderFAQ();
    refreshDashboard();
    toast(isNew ? '✅ FAQ added!' : '✅ FAQ updated!', 'success');
  });
}

function deleteFAQ(i) {
  if (!confirm('Delete this FAQ?')) return;
  siteData.faq.splice(i, 1);
  saveData();
  renderFAQ();
  refreshDashboard();
  toast('🗑️ FAQ deleted', 'warning');
}

// ===== CONTACT =====
function loadContactForm() {
  const c = siteData.contact || DEFAULTS.contact;
  setValue('contactHospital', c.hospital);
  setValue('contactAddr1', c.addr1);
  setValue('contactAddr2', c.addr2);
  setValue('contactState', c.state);
  setValue('clinic2Name', c.clinic2Name !== undefined ? c.clinic2Name : DEFAULTS.contact.clinic2Name);
  setValue('clinic2Addr', c.clinic2Addr !== undefined ? c.clinic2Addr : DEFAULTS.contact.clinic2Addr);
  setValue('clinic2Phone', c.clinic2Phone !== undefined ? c.clinic2Phone : DEFAULTS.contact.clinic2Phone);
  setValue('opdDays', c.opdDays);
  setValue('opdHours', c.opdHours);
  setValue('emergency', c.emergency);
  setValue('contactPhone1', c.phone1);
  setValue('contactPhone2', c.phone2);
  setValue('contactWA', c.wa);
  setValue('contactEmail', c.email);
  setValue('contactWebsite', c.website);
  setValue('contactBookingUrl', c.bookingUrl !== undefined ? c.bookingUrl : DEFAULTS.contact.bookingUrl);
  setValue('contactClinic2BookingUrl', c.clinic2BookingUrl !== undefined ? c.clinic2BookingUrl : DEFAULTS.contact.clinic2BookingUrl);
  setValue('socialFB', c.fb !== undefined ? c.fb : DEFAULTS.contact.fb);
  setValue('socialIG', c.ig !== undefined ? c.ig : DEFAULTS.contact.ig);
  setValue('socialYT', c.yt !== undefined ? c.yt : DEFAULTS.contact.yt);
  loadedSections.contact = true;
}

function _collectContactFromForm() {
  if (!loadedSections.contact) return;
  const fields = {
    hospital: 'contactHospital', addr1: 'contactAddr1', addr2: 'contactAddr2', state: 'contactState',
    clinic2Name: 'clinic2Name', clinic2Addr: 'clinic2Addr', clinic2Phone: 'clinic2Phone',
    opdDays: 'opdDays', opdHours: 'opdHours', emergency: 'emergency',
    phone1: 'contactPhone1', phone2: 'contactPhone2', wa: 'contactWA', email: 'contactEmail',
    website: 'contactWebsite', bookingUrl: 'contactBookingUrl', clinic2BookingUrl: 'contactClinic2BookingUrl', fb: 'socialFB', ig: 'socialIG', yt: 'socialYT'
  };
  for (const [key, id] of Object.entries(fields)) {
    siteData.contact[key] = getValue(id);
  }
}

function saveContactSilent() {
  if (!loadedSections.contact) return;
  _collectContactFromForm();
  persistSiteData();
}

function saveContact() {
  loadedSections.contact = true;
  _collectContactFromForm();
  if (persistSiteData()) {
    toast('✅ Contact info saved! Click 🚀 Publish to Site to view changes.', 'success');
  }
}

// ===== IMAGES & COLORS =====
function loadImagesForm() {
  const savedDoctor = getStorage('drAhujaDoctorPhoto');
  const dp = document.getElementById('doctorPhotoPreview');
  if (dp) dp.src = savedDoctor || 'doctor.jpg';

  const savedLogo = getStorage('drAhujaLogo');
  const lp = document.getElementById('logoPreview');
  if (lp) lp.src = savedLogo || 'logo_final.png';

  const savedDaVinci = getStorage('drAhujaDaVinci');
  const dv = document.getElementById('davinciPreview');
  if (dv) dv.src = savedDaVinci || 'davinci.jpg';

  const savedColors = getStorage('drAhujaColors');
  if (savedColors) {
    try {
      const c = JSON.parse(savedColors);
      setValue('colorPrimary', c.primary || '#0ea5e9');
      setValue('colorTeal', c.teal || '#0d9488');
      setValue('colorNavy', c.navy || '#0c1a2e');
    } catch (e) {}
  }
  previewColor();
  loadedSections.images = true;
}

function compressImageDataUrl(dataUrl, maxDim, isLogo) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const out = isLogo ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.84);
      resolve(out.length < dataUrl.length ? out : dataUrl);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function handleImgUpload(type) {
  const inputId = type === 'doctor' ? 'doctorPhotoInput' : type === 'logo' ? 'logoInput' : 'davinciInput';
  const previewId = type === 'doctor' ? 'doctorPhotoPreview' : type === 'logo' ? 'logoPreview' : 'davinciPreview';
  const input = document.getElementById(inputId);
  const file = input && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async e => {
    const compressed = await compressImageDataUrl(e.target.result, type === 'logo' ? 500 : 900, type === 'logo');
    const prev = document.getElementById(previewId);
    if (prev) prev.src = compressed;
    tempImages[type] = compressed;
    toast(`📸 ${type.charAt(0).toUpperCase() + type.slice(1)} image ready — click Apply to save`, 'success');
  };
  reader.readAsDataURL(file);
}

function saveDoctorPhoto() {
  if (!tempImages.doctor) { toast('⚠️ Please select a photo first', 'warning'); return; }
  if (setStorage('drAhujaDoctorPhoto', tempImages.doctor)) {
    applySavedAdminImages();
    broadcastSync();
    showSaveStatus(true);
    toast('✅ Doctor photo saved!', 'success');
  }
}

function saveLogo() {
  if (!tempImages.logo) { toast('⚠️ Please select a logo first', 'warning'); return; }
  if (setStorage('drAhujaLogo', tempImages.logo)) {
    broadcastSync();
    showSaveStatus(true);
    toast('✅ Logo saved!', 'success');
  }
}

function saveDaVinci() {
  if (!tempImages.davinci) { toast('⚠️ Please select an image first', 'warning'); return; }
  if (setStorage('drAhujaDaVinci', tempImages.davinci)) {
    broadcastSync();
    showSaveStatus(true);
    toast('✅ Da Vinci image saved!', 'success');
  }
}

function resetImage(type) {
  if (type === 'doctor') {
    removeStorage('drAhujaDoctorPhoto');
    delete tempImages.doctor;
    const dp = document.getElementById('doctorPhotoPreview');
    if (dp) dp.src = 'doctor.jpg';
    document.querySelectorAll('.sb-logo, .sb-doctor-photo, .dash-hero-photo, .topbar-user img').forEach(img => { img.src = 'doctor.jpg'; });
  } else if (type === 'logo') {
    removeStorage('drAhujaLogo');
    delete tempImages.logo;
    const lp = document.getElementById('logoPreview');
    if (lp) lp.src = 'logo_final.png';
  } else if (type === 'davinci') {
    removeStorage('drAhujaDaVinci');
    delete tempImages.davinci;
    const dv = document.getElementById('davinciPreview');
    if (dv) dv.src = 'davinci.jpg';
  }
  broadcastSync();
  toast('↺ Image reset to default', 'warning');
}

function previewColor() {
  const p = document.getElementById('colorPrimary')?.value || '#0ea5e9';
  const t = document.getElementById('colorTeal')?.value || '#0d9488';
  const n = document.getElementById('colorNavy')?.value || '#0c1a2e';
  const pv = document.getElementById('colorPrimaryVal'); if (pv) pv.textContent = p;
  const tv = document.getElementById('colorTealVal'); if (tv) tv.textContent = t;
  const nv = document.getElementById('colorNavyVal'); if (nv) nv.textContent = n;
}

function _collectColorsFromForm() {
  if (!loadedSections.images) return null;
  const colors = {
    primary: document.getElementById('colorPrimary')?.value || '#0ea5e9',
    teal: document.getElementById('colorTeal')?.value || '#0d9488',
    navy: document.getElementById('colorNavy')?.value || '#0c1a2e'
  };
  siteData.colors = colors;
  setStorage('drAhujaColors', JSON.stringify(colors));
  return colors;
}

function saveColors() {
  loadedSections.images = true;
  _collectColorsFromForm();
  persistSiteData();
  toast('✅ Brand colors saved! Click 🚀 Publish to Site to view changes.', 'success');
}

function resetColors() {
  removeStorage('drAhujaColors');
  delete siteData.colors;
  setValue('colorPrimary', '#0ea5e9');
  setValue('colorTeal', '#0d9488');
  setValue('colorNavy', '#0c1a2e');
  previewColor();
  persistSiteData();
  toast('↺ Colors reset to defaults', 'warning');
}

// ===== APPOINTMENTS =====
let _remoteOnlyAppts = [];

function loadAppointmentsFromStorage() {
  try {
    const savedAppts = getStorage('drAhujaAppointments');
    const stored = savedAppts ? JSON.parse(savedAppts) : [];
    if (Array.isArray(stored)) {
      const byKey = new Map();
      const makeKey = a => a.id || (a.name + '|' + a.phone + '|' + a.date);
      stored.forEach(a => byKey.set(makeKey(a), a));
      _remoteOnlyAppts.forEach(a => {
        const k = makeKey(a);
        if (!byKey.has(k)) byKey.set(k, a);
      });
      appointments = Array.from(byKey.values());
    }
  } catch (e) {}
}

function refreshAppointments() {
  loadAppointmentsFromStorage();
  refreshDashboard();
  renderAppointments();
  toast('🔄 Appointments refreshed (' + appointments.length + ')', 'success');
}

function upsertAppointment(appt, notify) {
  if (!appt || !appt.name) return;
  loadAppointmentsFromStorage();
  const key = appt.id || (appt.name + '|' + appt.phone + '|' + appt.date);
  if (!_remoteOnlyAppts.some(a => (a.id || (a.name + '|' + a.phone + '|' + a.date)) === key)) {
    _remoteOnlyAppts.push(appt);
  }
  const idx = appointments.findIndex(a => (a.id || (a.name + '|' + a.phone + '|' + a.date)) === key);
  if (idx >= 0) {
    appointments[idx] = { ...appointments[idx], ...appt };
  } else {
    appointments.push(appt);
    if (notify) toast('📋 New appointment request from ' + esc(appt.name) + '!', 'success');
  }
  setStorage('drAhujaAppointments', JSON.stringify(appointments));
  refreshDashboard();
  if (currentSection === 'appointments') renderAppointments();
}

function renderAppointments() {
  loadAppointmentsFromStorage();
  const empty = document.getElementById('apptEmpty');
  const table = document.getElementById('apptTable');
  const tbody = document.getElementById('apptTableBody');
  if (!empty || !table || !tbody) return;
  if (appointments.length === 0) {
    empty.style.display = 'block';
    table.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  table.style.display = 'table';
  const statusStyles = {
    Pending: 'background:rgba(245,158,11,0.14);color:#b45309;',
    Confirmed: 'background:rgba(14,165,233,0.14);color:#0369a1;',
    Completed: 'background:rgba(34,197,94,0.14);color:#15803d;'
  };
  tbody.innerHTML = appointments.map((a, i) => {
    const st = a.status || 'Pending';
    const stStyle = statusStyles[st] || statusStyles.Pending;
    return `
    <tr>
      <td>${i + 1}</td>
      <td>
        <strong>${esc(a.name)}</strong>
        ${a.email ? `<div style="font-size:11px;color:#64748b;">${esc(a.email)}</div>` : ''}
      </td>
      <td>${esc(a.phone)}</td>
      <td>
        <div style="font-weight:600;">${esc(a.concern)}</div>
        ${a.message ? `<div style="font-size:11px;color:#64748b;max-width:220px;white-space:normal;">${esc(a.message)}</div>` : ''}
      </td>
      <td><span class="${a.type === 'video' ? 'badge-video' : 'badge-inperson'}">${esc(a.type === 'video' ? 'Video' : a.type === 'clinic-kharar' ? 'Kharar Clinic' : 'In-Person')}</span></td>
      <td>${esc(a.city || '—')}</td>
      <td>
        <button onclick="cycleApptStatus(${i})" title="Click to change status" style="${stStyle}border:none;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;cursor:pointer;">
          ${esc(st)}
        </button>
      </td>
      <td style="font-size:12px;color:#64748b;">${esc(a.date || '—')}</td>
      <td style="white-space:nowrap;">
        <button class="edit-btn" onclick="prescribeFromAppt(${i})" title="Write E-Prescription" style="margin-right:4px;background:rgba(13,148,136,0.12);color:#0f766e;">℞</button>
        <button class="edit-btn" onclick="editAppointmentModal(${i})" title="Edit" style="margin-right:4px;">✏️</button>
        <button class="delete-btn" onclick="deleteAppt(${i})" title="Delete">🗑️</button>
      </td>
    </tr>`;
  }).join('');
}

function addAppointmentModal() {
  openAppointmentModal(-1, {
    id: 'appt_' + Date.now(),
    name: '',
    phone: '',
    email: '',
    city: '',
    concern: 'Kidney Stone',
    message: '',
    type: 'in-person',
    status: 'Confirmed',
    date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
  });
}

function editAppointmentModal(i) {
  if (!appointments[i]) return;
  openAppointmentModal(i, appointments[i]);
}

function openAppointmentModal(i, a) {
  const isNew = i === -1;
  openModal(isNew ? 'Add Appointment' : 'Edit Appointment', `
    <div class="form-row">
      <div class="form-group"><label>Patient Name *</label><input id="mApptName" type="text" value="${esc(a.name)}" placeholder="Full Name"/></div>
      <div class="form-group"><label>Phone Number *</label><input id="mApptPhone" type="text" value="${esc(a.phone)}" placeholder="+91 XXXXX XXXXX"/></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Email</label><input id="mApptEmail" type="email" value="${esc(a.email)}" placeholder="patient@email.com"/></div>
      <div class="form-group"><label>City</label><input id="mApptCity" type="text" value="${esc(a.city)}" placeholder="Mohali"/></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Primary Concern *</label><input id="mApptConcern" type="text" value="${esc(a.concern)}" placeholder="Kidney Stone / BPH / Consultation"/></div>
      <div class="form-group"><label>Consultation Type</label>
        <select id="mApptType">
          <option value="in-person" ${a.type !== 'video' && a.type !== 'clinic-kharar' ? 'selected' : ''}>In-Person (Max Hospital)</option>
          <option value="clinic-kharar" ${a.type === 'clinic-kharar' ? 'selected' : ''}>In-Person (Kharar Clinic)</option>
          <option value="video" ${a.type === 'video' ? 'selected' : ''}>Video Consultation</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label>Status</label>
        <select id="mApptStatus">
          <option value="Pending" ${(a.status || 'Pending') === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Confirmed" ${a.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="Completed" ${a.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      </div>
      <div class="form-group"><label>Date / Time</label><input id="mApptDate" type="text" value="${esc(a.date)}"/></div>
    </div>
    <div class="form-group"><label>Notes / Symptoms</label><textarea id="mApptMsg" rows="3" placeholder="Brief notes...">${esc(a.message)}</textarea></div>`, () => {
    const name = getValue('mApptName');
    const phone = getValue('mApptPhone');
    const concern = getValue('mApptConcern');
    if (!name || !phone) { toast('⚠️ Please enter patient name and phone', 'warning'); return false; }
    const item = {
      ...a,
      name,
      phone,
      email: getValue('mApptEmail'),
      city: getValue('mApptCity'),
      concern: concern || 'General Consultation',
      type: getValue('mApptType') || 'in-person',
      status: getValue('mApptStatus') || 'Pending',
      date: getValue('mApptDate') || new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      message: getValue('mApptMsg')
    };
    if (isNew) appointments.push(item);
    else appointments[i] = item;
    setStorage('drAhujaAppointments', JSON.stringify(appointments));
    renderAppointments();
    refreshDashboard();
    toast(isNew ? '✅ Appointment added!' : '✅ Appointment updated!', 'success');
  });
}

function cycleApptStatus(i) {
  if (!appointments[i]) return;
  const order = ['Pending', 'Confirmed', 'Completed'];
  const curr = appointments[i].status || 'Pending';
  const next = order[(order.indexOf(curr) + 1) % order.length];
  appointments[i].status = next;
  setStorage('drAhujaAppointments', JSON.stringify(appointments));
  renderAppointments();
  refreshDashboard();
  toast('📋 Status updated to ' + next, 'success');
}

function deleteAppt(i) {
  if (!confirm('Delete this appointment?')) return;
  const removed = appointments.splice(i, 1)[0];
  if (removed) {
    const rKey = removed.id || (removed.name + '|' + removed.phone + '|' + removed.date);
    _remoteOnlyAppts = _remoteOnlyAppts.filter(a => (a.id || (a.name + '|' + a.phone + '|' + a.date)) !== rKey);
  }
  setStorage('drAhujaAppointments', JSON.stringify(appointments));
  renderAppointments();
  refreshDashboard();
  toast('🗑️ Appointment deleted', 'warning');
}

function clearAppointments() {
  if (!confirm('Clear ALL appointments? This cannot be undone.')) return;
  appointments = [];
  _remoteOnlyAppts = [];
  setStorage('drAhujaAppointments', JSON.stringify(appointments));
  renderAppointments();
  refreshDashboard();
  toast('🗑️ All appointments cleared', 'warning');
}

function exportCSV() {
  loadAppointmentsFromStorage();
  if (!appointments || appointments.length === 0) {
    toast('⚠️ No appointments to export', 'warning');
    return;
  }
  const headers = ['#', 'Name', 'Phone', 'Email', 'Concern', 'Message', 'Type', 'City', 'Status', 'Date'];
  const rows = appointments.map((a, i) => [
    i + 1, a.name || '', a.phone || '', a.email || '', a.concern || '', a.message || '', a.type || 'in-person', a.city || '', a.status || 'Pending', a.date || ''
  ].map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','));
  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'appointments_drmanishahuja.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('📥 Appointments exported to CSV!', 'success');
}

// ===== RESET ALL =====
function resetAllData() {
  if (!confirm('Reset ALL website content to defaults? This cannot be undone!')) return;
  removeStorage('drAhujaSiteData');
  removeStorage('drAhujaColors');
  removeStorage('drAhujaSEO');
  loadedSections = {};
  loadData();
  broadcastSync();
  toast('↺ All data reset to defaults', 'warning');
  showSection('dashboard');
}

// ===== MODAL =====
function openModal(title, html, onSave) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
  modalCallback = onSave;
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
  modalCallback = null;
  editIndex = null;
}

function modalSave() {
  if (modalCallback) {
    const res = modalCallback();
    if (res === false) return;
    closeModal();
  }
}

// ===== TOAST =====
function toast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const div = document.createElement('div');
  div.className = `toast ${type}`;
  div.innerHTML = msg;
  container.appendChild(div);
  setTimeout(() => {
    div.classList.add('removing');
    setTimeout(() => div.remove(), 300);
  }, 3500);
}

// ===== HELPERS =====
function getValue(id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; }
function setValue(id, val) { const el = document.getElementById(id); if (el) el.value = val !== undefined && val !== null ? String(val) : ''; }
function esc(str) { if (!str) return ''; return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ===== GENERATE site-data.js CONTENT =====
function generateSiteDataContent() {
  collectAllFormData();
  const exportObj = JSON.parse(JSON.stringify(siteData));
  exportObj._updatedAt = Date.now();
  try {
    const c = getStorage('drAhujaColors');
    if (c) exportObj.colors = JSON.parse(c);
  } catch (e) {}
  try {
    const s = getStorage('drAhujaSEO');
    if (s) exportObj.seo = JSON.parse(s);
  } catch (e) {}
  const ts = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  return '/* DR. MANISH AHUJA – WEBSITE CONTENT DATA\n   Admin Panel Export: ' + ts + '\n   Save this file as site-data.js in your UROLOGIST folder */\n\nwindow.DR_AHUJA_DATA = ' + JSON.stringify(exportObj, null, 2) + ';\n';
}

async function downloadDataJS() {
  // Flush any pending uploaded images too
  if (tempImages.doctor) setStorage('drAhujaDoctorPhoto', tempImages.doctor);
  if (tempImages.logo) setStorage('drAhujaLogo', tempImages.logo);
  if (tempImages.davinci) setStorage('drAhujaDaVinci', tempImages.davinci);

  persistSiteData();
  const content = generateSiteDataContent();

  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: 'site-data.js',
        types: [{ description: 'JavaScript File', accept: { 'application/javascript': ['.js'] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      toast('✅ site-data.js saved! Refresh the website to see your changes.', 'success');
      return true;
    } catch (e) {
      if (e.name === 'AbortError') return false;
    }
  }

  const blob = new Blob([content], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'site-data.js';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('📥 site-data.js downloaded — replace the file in your UROLOGIST folder for permanent file backup.', 'success');
  return true;
}

// ===== PUBLISH TO SITE (Instant Live Preview + Sync) =====
function publishToSite() {
  // Save any pending uploaded images automatically
  if (tempImages.doctor) { setStorage('drAhujaDoctorPhoto', tempImages.doctor); applySavedAdminImages(); }
  if (tempImages.logo) setStorage('drAhujaLogo', tempImages.logo);
  if (tempImages.davinci) setStorage('drAhujaDaVinci', tempImages.davinci);

  collectAllFormData();
  persistSiteData();

  toast('🚀 Changes published! Opening website…', 'success');
  previewWindowRef = window.open('index.html', '_blank');
  // Re-send postMessage shortly in case the new tab finishes loading after initial open
  setTimeout(broadcastSync, 400);
  setTimeout(broadcastSync, 1000);
}

function openLivePreview(e) {
  if (e) e.preventDefault();
  publishToSite();
  return false;
}

// ===== REPAIR CORRUPTED DATA =====
function repairAndResetData() {
  if (!confirm('This will clear any corrupted saved data and reload clean defaults.\nYour custom content (testimonials, procedures etc.) will be reset.\n\nContinue?')) return;
  removeStorage('drAhujaSiteData');
  removeStorage('drAhujaColors');
  removeStorage('drAhujaSEO');
  removeStorage('drAhujaDoctorPhoto');
  removeStorage('drAhujaLogo');
  removeStorage('drAhujaDaVinci');
  tempImages = {};
  loadedSections = {};
  loadData();
  applySavedAdminImages();
  broadcastSync();
  showSection('dashboard');
  toast('✅ Data repaired and reloaded from clean defaults!', 'success');
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', e => {
  if (!isAuthenticated()) return;
  if (e.key === 'Escape') closeModal();
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    const savers = { hero: saveHero, about: saveAbout, contact: saveContact, seo: saveSEO, images: saveColors };
    if (savers[currentSection]) savers[currentSection]();
  }
});

// ===== SEO =====
function loadSEOForm() {
  const saved = getStorage('drAhujaSEO');
  let s = null;
  try { s = saved ? JSON.parse(saved) : null; } catch (e) {}
  if (!s) s = siteData.seo || DEFAULTS.seo;
  setValue('seoTitle', s.title);
  setValue('seoDesc', s.desc);
  setValue('seoKeywords', s.keywords);
  setValue('seoOGTitle', s.ogTitle);
  setValue('seoOGDesc', s.ogDesc);
  setValue('seoCanonical', s.canonical);
  updateSEOPreview(s.title, s.desc);

  const tInput = document.getElementById('seoTitle');
  const dInput = document.getElementById('seoDesc');
  if (tInput) tInput.oninput = () => updateSEOPreview(tInput.value, dInput ? dInput.value : '');
  if (dInput) dInput.oninput = () => updateSEOPreview(tInput ? tInput.value : '', dInput.value);
  loadedSections.seo = true;
}

function _collectSEOFromForm() {
  if (!loadedSections.seo) return null;
  const seo = {
    title: getValue('seoTitle'),
    desc: getValue('seoDesc'),
    keywords: getValue('seoKeywords'),
    ogTitle: getValue('seoOGTitle'),
    ogDesc: getValue('seoOGDesc'),
    canonical: getValue('seoCanonical')
  };
  siteData.seo = seo;
  setStorage('drAhujaSEO', JSON.stringify(seo));
  return seo;
}

function saveSEOSilent() {
  if (!loadedSections.seo) return;
  _collectSEOFromForm();
  persistSiteData();
}

function saveSEO() {
  loadedSections.seo = true;
  const seo = _collectSEOFromForm();
  persistSiteData();
  if (seo) updateSEOPreview(seo.title, seo.desc);
  toast('✅ SEO settings saved! Click 🚀 Publish to Site to view changes.', 'success');
}

function updateSEOPreview(title, desc) {
  const t = document.getElementById('seoPreviewTitle');
  const d = document.getElementById('seoPreviewDesc');
  if (t && title) t.textContent = title;
  if (d && desc) d.textContent = desc;
}

// ===== E-PRESCRIPTION INTEGRATION =====
let _rxInitialized = false;
function loadEPrescriptionSection() {
  if (!window.EPrescriptionApp) return;
  if (!_rxInitialized) {
    window.EPrescriptionApp.init('rxAdminMount', { standalone: false });
    _rxInitialized = true;
  } else {
    window.EPrescriptionApp.refresh();
  }
}

function prescribeFromAppt(i) {
  const appt = appointments[i];
  if (!appt) return;
  showSection('eprescription');
  if (window.EPrescriptionApp) {
    window.EPrescriptionApp.loadPatientFromAppointment(appt, true);
  }
}

console.log('%c🔐 Admin Panel – Dr. Manish Ahuja', 'color:#0ea5e9;font-size:14px;font-weight:bold;');
