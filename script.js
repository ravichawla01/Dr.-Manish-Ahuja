/* ============================================================
   DR. MANISH AHUJA - UROLOGY WEBSITE JAVASCRIPT
   Premium Interactivity, Animations & Effects
   ============================================================ */

'use strict';

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  loadAdminData();   // Apply any admin-panel changes first
  requestOpenerSync(); // Pull latest state if opened from Admin Panel (works even on isolated file://)
  initParticles();
  initNavbar();
  initHamburger();
  initCounters();
  initScrollAnimations();
  initTestimonials();
  initProcedureTabs();
  initScrollToTop();
  initSmoothScroll();
  initFormSubmit();
  initNavActiveLinks();
});

let _countersAnimated = false;
let _testimonialsCtrl = null;
let _syncChannel = null;

function applyLiveSyncAndRefresh(directPayload) {
  loadAdminData(directPayload);
  if (_testimonialsCtrl && _testimonialsCtrl.refresh) _testimonialsCtrl.refresh();
  bindProcedureTabHandlers();
  bindSpecCardTilt();
}

// Auto-sync when admin changes data in another tab
window.addEventListener('storage', (e) => {
  if (!e || e.key !== 'drAhujaAppointments') {
    applyLiveSyncAndRefresh();
  }
});

// BroadcastChannel instant sync across tabs
if (typeof BroadcastChannel !== 'undefined') {
  try {
    _syncChannel = new BroadcastChannel('drAhujaSync');
    _syncChannel.onmessage = (e) => {
      if (e.data && e.data.type === 'DR_AHUJA_SYNC' && e.data.payload) {
        ingestSyncedPayload(e.data.payload);
      }
    };
  } catch (e) {}
}

// postMessage sync (works across window.open even when localStorage is isolated)
function requestOpenerSync() {
  if (window.opener && !window.opener.closed) {
    try { window.opener.postMessage({ type: 'DR_AHUJA_REQUEST_SYNC' }, '*'); } catch (e) {}
  }
}

window.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'DR_AHUJA_SYNC' && e.data.payload) {
    ingestSyncedPayload(e.data.payload);
  }
});

function ingestSyncedPayload(payload) {
  try {
    if (payload.siteData) localStorage.setItem('drAhujaSiteData', JSON.stringify(payload.siteData));
    if (payload.colors) localStorage.setItem('drAhujaColors', JSON.stringify(payload.colors));
    if (payload.seo) localStorage.setItem('drAhujaSEO', JSON.stringify(payload.seo));
    if (payload.doctorPhoto) localStorage.setItem('drAhujaDoctorPhoto', payload.doctorPhoto);
    if (payload.logo) localStorage.setItem('drAhujaLogo', payload.logo);
    if (payload.davinci) localStorage.setItem('drAhujaDaVinci', payload.davinci);
  } catch (e) {}
  applyLiveSyncAndRefresh(payload);
}

function setBtnTextKeepingSvg(el, newText) {
  if (!el || !newText) return;
  const svg = el.querySelector('svg');
  if (svg) {
    el.innerHTML = '';
    el.appendChild(svg);
    el.appendChild(document.createTextNode(' ' + newText));
  } else {
    el.textContent = newText;
  }
}

// ===== LOAD ADMIN CMS DATA (admin panel → website sync) =====
function loadAdminData(directPayload) {
  try {
    // ── Main Site Data ─────────────────────────────────────
    const fileData = window.DR_AHUJA_DATA || null;
    let localData = null;
    try {
      const raw = localStorage.getItem('drAhujaSiteData');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.about && parsed.contact) {
          localData = parsed;
        } else {
          localStorage.removeItem('drAhujaSiteData');
        }
      }
    } catch (e) {}

    let data = null;
    if (directPayload && directPayload.siteData) {
      data = directPayload.siteData;
    } else if (localData && fileData) {
      data = ((fileData._updatedAt || 0) > (localData._updatedAt || 0)) ? fileData : localData;
    } else {
      data = localData || fileData;
    }

    // ── Brand Colors ──────────────────────────────────────
    let colorsObj = (directPayload && directPayload.colors) || null;
    if (!colorsObj) {
      try {
        const cRaw = localStorage.getItem('drAhujaColors');
        if (cRaw) colorsObj = JSON.parse(cRaw);
      } catch (e) {}
    }
    if (!colorsObj && data && data.colors) colorsObj = data.colors;
    if (colorsObj) {
      const r = document.documentElement;
      if (colorsObj.primary) r.style.setProperty('--primary', colorsObj.primary);
      if (colorsObj.teal)    r.style.setProperty('--teal',    colorsObj.teal);
      if (colorsObj.navy)    r.style.setProperty('--navy',    colorsObj.navy);
    }

    // ── Doctor Photo ──────────────────────────────────────
    const doctorPhoto = (directPayload && directPayload.doctorPhoto) || localStorage.getItem('drAhujaDoctorPhoto');
    if (doctorPhoto) {
      document.querySelectorAll('img[src="doctor.jpg"], .hero-doctor-img, .about-img')
              .forEach(img => img.src = doctorPhoto);
    }

    // ── Logo ──────────────────────────────────────────────
    const logoImg = (directPayload && directPayload.logo) || localStorage.getItem('drAhujaLogo');
    if (logoImg) {
      document.querySelectorAll('img[src="logo_final.png"], .nav-logo-img, .footer-logo-img')
              .forEach(img => img.src = logoImg);
    }

    // ── Da Vinci Robot Image ──────────────────────────────
    const davinciImg = (directPayload && directPayload.davinci) || localStorage.getItem('drAhujaDaVinci');
    if (davinciImg) {
      document.querySelectorAll('img[src="davinci.jpg"], .davinci-img')
              .forEach(img => img.src = davinciImg);
    }

    if (data) {
      // ── HERO ───────────────────────────────────────────────
      const h = data.hero;
      if (h) {
        const h1 = document.querySelector('.hero-title');
        if (h1 && (h.line1 || h.line2 || h.line3)) {
          const kicker = h1.querySelector('.hero-kicker')?.outerHTML || '<span class="hero-kicker">Dr. Manish Ahuja &middot; Best Urologist in Mohali &amp; Kharar</span>';
          h1.innerHTML = kicker + ' ' + escHTML(h.line1 || '') + (h.line2 ? ' <br/><span class="gradient-text">' + escHTML(h.line2) + '</span>' : '') + (h.line3 ? ' <br/>' + escHTML(h.line3) : '');
        }

        const sub = document.querySelector('.hero-subtitle');
        if (sub && h.subtitle !== undefined && h.subtitle !== '') sub.innerHTML = h.subtitle;

        if (h.btn1) {
          setBtnTextKeepingSvg(document.getElementById('hero-book-btn'), h.btn1);
          const navBook = document.getElementById('btn-book');
          if (navBook) navBook.textContent = h.btn1;
        }
        if (h.btn2) {
          setBtnTextKeepingSvg(document.getElementById('hero-wa-btn'), h.btn2);
        }

        const statEls = document.querySelectorAll('.stat-num[data-target]');
        const setStat = (el, val) => {
          if (!el || val === undefined || val === null || val === '') return;
          const n = parseInt(val, 10) || 0;
          el.setAttribute('data-target', n);
          if (_countersAnimated) {
            el.textContent = n.toLocaleString() + (n >= 15 ? '+' : '');
          }
        };
        setStat(statEls[0], h.statYears);
        setStat(statEls[1], h.statSurgeries);
        setStat(statEls[2], h.statReviews);

        if (h.statRoboticLabel) {
          const rl = document.querySelector('.robotic-stat .stat-label');
          if (rl) rl.innerHTML = escHTML(h.statRoboticLabel) + '<br/>Robotic Surgery';
        }
      }

      // ── ABOUT ──────────────────────────────────────────────
      const a = data.about;
      if (a) {
        if (a.doctorName) {
          const titleEl = document.querySelector('.about-text-col .section-title');
          if (titleEl) titleEl.textContent = 'Meet ' + a.doctorName;
          document.querySelectorAll('.hero-img-name, .logo-name, .footer-logo-name').forEach(el => {
            el.textContent = a.doctorName;
          });
        }

        const expNum = document.querySelector('.exp-num');
        if (expNum && a.doctorYears) expNum.textContent = a.doctorYears;

        const introEl = document.querySelector('.about-intro');
        if (introEl && a.intro) introEl.innerHTML = a.intro;

        const descEl = document.querySelector('.about-text');
        if (descEl && a.desc) descEl.innerHTML = a.desc;

        if (a.hospital) {
          const hn = document.querySelector('.fortis-name');
          if (hn) hn.textContent = a.hospital;
          const tb = document.getElementById('topbar-hospital');
          if (tb) tb.textContent = a.hospital;
        }

        if (a.qualifications && a.qualifications.length > 0) {
          const qc = document.querySelector('.about-qualifications');
          if (qc) {
            qc.innerHTML = a.qualifications.map(q =>
              '<div class="qual-item">' +
                '<div class="qual-icon">' + escHTML(q.icon || '\uD83C\uDF93') + '</div>' +
                '<div class="qual-info">' +
                  '<div class="qual-degree">' + escHTML(q.degree) + '</div>' +
                  '<div class="qual-institution">' + escHTML(q.institution) + '</div>' +
                '</div>' +
              '</div>'
            ).join('');
          }
        }
      }

      // ── SPECIALITIES ───────────────────────────────────────
      if (data.specialities && data.specialities.length > 0) {
        const sg = document.getElementById('specialities-grid');
        const defaultAnchors = ['robotic', 'kidney', 'prostate', 'bladder', 'stones', 'male-health'];
        if (sg) {
          sg.innerHTML = data.specialities.map((s, i) =>
            '<div class="spec-card ' + (i === 1 ? 'featured-card' : '') + '" ' +
            'id="' + escHTML(s.anchor || defaultAnchors[i] || ('spec-' + (s.id || i))) + '" data-aos="fade-up" data-delay="' + (i * 100) + '">' +
              '<div class="spec-icon-wrap ' + (s.gradient || 'gradient-blue') + '">' +
                '<span style="font-size:28px;">' + escHTML(s.icon || '\uD83D\uDD2C') + '</span>' +
              '</div>' +
              (i === 1 ? '<div class="featured-ribbon">Most Treated</div>' : '') +
              '<h3 class="spec-title">' + escHTML(s.title) + '</h3>' +
              '<p class="spec-desc">' + escHTML(s.desc) + '</p>' +
              '<div class="spec-tags">' +
                (s.tags || []).map(t => '<span class="spec-tag">' + escHTML(t) + '</span>').join('') +
              '</div>' +
            '</div>'
          ).join('');
        }
      }

      // ── PROCEDURES ─────────────────────────────────────────
      if (data.procedures && data.procedures.length > 0) {
        const pg = document.getElementById('procedures-grid');
        if (pg) {
          pg.innerHTML = data.procedures.map(p => {
            const badgeMap = {
              robotic: 'robotic-badge',
              laparoscopic: 'lap-badge',
              endoscopic: 'endo-badge',
              microsurgical: 'micro-badge',
              'ultrasound-guided': 'usg-badge',
              'advanced-technology': 'adv-badge'
            };
            const labelMap = {
              robotic: 'Robotic',
              laparoscopic: 'Laparoscopic',
              endoscopic: 'Endoscopic',
              microsurgical: 'Microsurgical',
              'ultrasound-guided': 'Ultrasound Guided',
              'advanced-technology': 'Advanced Technology'
            };
            const bc = badgeMap[p.category] || 'endo-badge';
            const cl = labelMap[p.category] || (p.category ? p.category.charAt(0).toUpperCase() + p.category.slice(1) : 'Procedure');
            return '<div class="proc-card" data-category="' + escHTML(p.category || 'all') + '">' +
              '<div class="proc-badge ' + bc + '">' + cl + '</div>' +
              '<h4>' + escHTML(p.title) + '</h4>' +
              '<p>' + escHTML(p.desc) + '</p>' +
            '</div>';
          }).join('');
        }
      }

      // ── ACHIEVEMENTS ───────────────────────────────────────
      if (data.achievements && data.achievements.length > 0) {
        const ag = document.querySelector('.achievements-grid');
        if (ag) {
          ag.innerHTML = data.achievements.map((ac, i) =>
            '<div class="ach-card" data-aos="zoom-in" data-delay="' + (i * 100) + '">' +
              '<div class="ach-icon">' + escHTML(ac.icon || '\uD83C\uDFC6') + '</div>' +
              '<h4>' + escHTML(ac.title) + '</h4>' +
              '<p>' + escHTML(ac.desc) + '</p>' +
            '</div>'
          ).join('');
        }
      }

      // ── TESTIMONIALS ───────────────────────────────────────
      if (data.testimonials && data.testimonials.length > 0) {
        const tt = document.getElementById('testimonials-track');
        if (tt) {
          tt.innerHTML = data.testimonials.map(t =>
            '<div class="testi-card">' +
              '<div class="testi-stars">' + '\u2605'.repeat(t.stars || 5) + '</div>' +
              '<p class="testi-text">\u201C' + escHTML(t.text) + '\u201D</p>' +
              '<div class="testi-author">' +
                '<div class="testi-avatar">' + escHTML(t.initials || '??') + '</div>' +
                '<div class="testi-info">' +
                  '<strong>' + escHTML(t.name) + '</strong>' +
                  '<span>' + escHTML(t.role) + '</span>' +
                '</div>' +
              '</div>' +
            '</div>'
          ).join('');
        }
      }

      // ── FAQ ────────────────────────────────────────────────
      if (data.faq && data.faq.length > 0) {
        const fg = document.querySelector('.faq-grid');
        if (fg) {
          fg.innerHTML = data.faq.map((f, i) => {
            const ans = (f.a && f.a.includes('filling the contact form on this page') && fileData && fileData.faq && fileData.faq[1])
              ? fileData.faq[1].a
              : f.a;
            return '<div class="faq-item" id="faq' + (i + 1) + '">' +
              '<button class="faq-question" onclick="toggleFAQ(\'faq' + (i + 1) + '\')">' +
                escHTML(f.q) +
                '<span class="faq-arrow">\u25BC</span>' +
              '</button>' +
              '<div class="faq-answer">' + escHTML(ans) + '</div>' +
            '</div>';
          }).join('');
        }
      }

      // ── CONTACT ────────────────────────────────────────────
      const c = data.contact;
      if (c) {
        if (c.phone1) {
          const cleanTel = 'tel:' + c.phone1.replace(/[\s\-]/g, '');
          document.querySelectorAll('a[href^="tel:"]').forEach(el => {
            if (el.id === 'contact-clinic2-phone' || el.id === 'footer-clinic2-phone') return;
            el.href = cleanTel;
            if (el.id === 'appt-call-btn') {
              el.textContent = '\uD83D\uDCDE Call ' + c.phone1;
            } else if (el.id !== 'btn-call' && !el.querySelector('svg')) {
              el.textContent = c.phone1;
            }
          });
        }
        if (c.email) {
          document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
            el.textContent = c.email;
            el.href = 'mailto:' + c.email;
          });
        }
        if (c.wa) {
          const waNum = c.wa.replace(/[^0-9]/g, '');
          document.querySelectorAll('a[href*="wa.me"]').forEach(el => {
            el.href = 'https://wa.me/' + waNum;
          });
        }
        if (c.phone2) {
          const contactWaLink = document.querySelector('.contact-card a[href*="wa.me"]');
          if (contactWaLink) contactWaLink.textContent = c.phone2 + ' (Chat with Team)';
        }
        if (c.hospital) {
          const hn = document.querySelector('.fortis-name');
          if (hn) hn.textContent = c.hospital;
          const tb = document.getElementById('topbar-hospital');
          if (tb) tb.textContent = c.hospital;
          const dl = document.querySelector('.davinci-label');
          if (dl) dl.textContent = 'Da Vinci Robotic System \u00B7 ' + c.hospital;
          const ip = document.getElementById('consult-inperson-text');
          if (ip) ip.textContent = '\uD83C\uDFE5 In-Person (' + c.hospital + ')';
          const ac1 = document.getElementById('appt-clinic1-name');
          if (ac1) ac1.textContent = c.hospital;
        }
        const addrEl = document.getElementById('contact-address');
        if (addrEl && (c.hospital || c.addr1 || c.addr2)) {
          const line3 = [c.addr2, c.state].filter(Boolean).join(', ');
          addrEl.innerHTML = [c.hospital, c.addr1, line3].filter(Boolean).map(escHTML).join('<br/>');
        }
        // Second clinic address (Ahuja Diagnostic Centre & Kidney Care Clinic, Kharar)
        const defC = (fileData && fileData.contact) || {};
        const calBtn = document.getElementById('book-calendar-btn');
        const c1Link = document.getElementById('appt-clinic1-link');
        let bUrl = c.bookingUrl || defC.bookingUrl;
        if (bUrl === 'https://calendar.app.google/pEAP6hYr2eLYeUj47' && defC.bookingUrl) bUrl = defC.bookingUrl;
        if (calBtn && bUrl) calBtn.href = bUrl;
        if (c1Link && bUrl) c1Link.href = bUrl;
        const calClinicBtn = document.getElementById('book-clinic-calendar-btn');
        const c2Link = document.getElementById('appt-clinic2-link');
        let c2Url = c.clinic2BookingUrl || defC.clinic2BookingUrl;
        if (c2Url === 'https://calendar.app.google/8qHkwBWcFi6VQJq79' && defC.clinic2BookingUrl) c2Url = defC.clinic2BookingUrl;
        if (calClinicBtn && c2Url) calClinicBtn.href = c2Url;
        if (c2Link && c2Url) c2Link.href = c2Url;
        let c2Name = c.clinic2Name !== undefined ? c.clinic2Name : defC.clinic2Name;
        if (c2Name === 'Ahuja Diagnostic Centre' && defC.clinic2Name) c2Name = defC.clinic2Name;
        const ac2 = document.getElementById('appt-clinic2-name');
        if (ac2 && c2Name) ac2.textContent = c2Name;
        let c2Addr = c.clinic2Addr !== undefined ? c.clinic2Addr : defC.clinic2Addr;
        if (c2Addr && c2Addr.includes('Sector 123')) c2Addr = c2Addr.replace(/Sector 123/g, 'Sector 126');
        const c2Phone = c.clinic2Phone !== undefined ? c.clinic2Phone : defC.clinic2Phone;
        const c2Item = document.getElementById('contact-clinic2-item');
        if (c2Item) c2Item.style.display = (c2Name || c2Addr) ? '' : 'none';
        const c2AddrEl = document.getElementById('contact-clinic2-address');
        if (c2AddrEl && (c2Name || c2Addr)) {
          c2AddrEl.innerHTML = [c2Name, c2Addr].filter(Boolean).map(escHTML).join('<br/>');
        }
        const c2PhoneEl = document.getElementById('contact-clinic2-phone');
        if (c2PhoneEl) {
          if (c2Phone) {
            c2PhoneEl.style.display = '';
            c2PhoneEl.textContent = 'Mob No. ' + c2Phone;
            c2PhoneEl.href = 'tel:' + c2Phone.replace(/[\s\-]/g, '');
          } else {
            c2PhoneEl.style.display = 'none';
          }
        }
        const c2RadioEl = document.getElementById('consult-clinic2-text');
        if (c2RadioEl && c2Name) {
          c2RadioEl.textContent = '\uD83E\uDE7A In-Person (' + c2Name + ', Kharar)';
        }
        const fC2 = document.getElementById('footer-clinic2');
        const fC2Txt = document.getElementById('footer-clinic2-text');
        const fC2Ph = document.getElementById('footer-clinic2-phone');
        if (fC2) fC2.style.display = (c2Name || c2Addr) ? '' : 'none';
        if (fC2Txt && (c2Name || c2Addr)) fC2Txt.textContent = [c2Name, c2Addr].filter(Boolean).join(', ');
        if (fC2Ph && c2Phone) {
          fC2Ph.textContent = c2Phone;
          fC2Ph.href = 'tel:' + c2Phone.replace(/[\s\-]/g, '');
        }
        const hC2Badge = document.getElementById('hero-clinic2-badge');
        const hC2Name = document.getElementById('hero-clinic2-name');
        const hC2Addr = document.getElementById('hero-clinic2-addr');
        if (hC2Badge) hC2Badge.style.display = (c2Name || c2Addr) ? '' : 'none';
        if (hC2Name && c2Name) hC2Name.textContent = c2Name;
        if (hC2Addr && (c2Addr || c2Phone)) {
          hC2Addr.textContent = [c2Addr, c2Phone ? ('Mob: ' + c2Phone) : ''].filter(Boolean).join(' · ');
        }
        const opdEl = document.getElementById('contact-opd-hours');
        if (opdEl) {
          opdEl.innerHTML =
            escHTML(c.opdDays  || 'Mon \u2013 Sat') + ': ' +
            escHTML(c.opdHours || '9:00 AM \u2013 5:00 PM') + '<br/>' +
            escHTML(c.emergency || 'Emergency: 24\xD77 Available');
        }
        if (c.fb && c.fb !== '#') {
          const fbLink = document.querySelector('.footer-social a[aria-label="Facebook"]');
          if (fbLink) fbLink.href = c.fb;
          const floatFb = document.getElementById('floating-fb');
          if (floatFb) floatFb.href = c.fb;
        }
        if (c.ig && c.ig !== '#') {
          const igLink = document.querySelector('.footer-social a[aria-label="Instagram"]');
          if (igLink) igLink.href = c.ig;
          const floatIg = document.getElementById('floating-ig');
          if (floatIg) floatIg.href = c.ig;
        }
        if (c.yt && c.yt !== '#') {
          const ytLink = document.querySelector('.footer-social a[aria-label="YouTube"]');
          if (ytLink) ytLink.href = c.yt;
          const floatYt = document.getElementById('floating-yt');
          if (floatYt) floatYt.href = c.yt;
        }
      }
    }

    // ── SEO ────────────────────────────────────────────────
    let seoObj = (directPayload && directPayload.seo) || null;
    if (!seoObj) {
      try {
        const seoRaw = localStorage.getItem('drAhujaSEO');
        if (seoRaw) seoObj = JSON.parse(seoRaw);
      } catch (e) {}
    }
    if (!seoObj && data && data.seo) seoObj = data.seo;
    if (seoObj) {
      if (seoObj.title) document.title = seoObj.title;
      const md = document.querySelector('meta[name="description"]');
      if (md && seoObj.desc) md.setAttribute('content', seoObj.desc);
      const mk = document.querySelector('meta[name="keywords"]');
      if (mk && seoObj.keywords) mk.setAttribute('content', seoObj.keywords);
      const ogt = document.querySelector('meta[property="og:title"]');
      if (ogt && (seoObj.ogTitle || seoObj.title)) ogt.setAttribute('content', seoObj.ogTitle || seoObj.title);
      const ogd = document.querySelector('meta[property="og:description"]');
      if (ogd && (seoObj.ogDesc || seoObj.desc)) ogd.setAttribute('content', seoObj.ogDesc || seoObj.desc);
      const twt = document.querySelector('meta[name="twitter:title"]');
      if (twt && (seoObj.ogTitle || seoObj.title)) twt.setAttribute('content', seoObj.ogTitle || seoObj.title);
      const twd = document.querySelector('meta[name="twitter:description"]');
      if (twd && (seoObj.ogDesc || seoObj.desc)) twd.setAttribute('content', seoObj.ogDesc || seoObj.desc);
      const can = document.querySelector('link[rel="canonical"]');
      if (can && seoObj.canonical) can.setAttribute('href', seoObj.canonical);
    }

  } catch (e) { console.warn('Admin data load error:', e); }
}

function escHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}


// ===== PARTICLE SYSTEM =====
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const colors = ['#0ea5e9', '#0d9488', '#8b5cf6', '#38bdf8', '#14b8a6'];

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 15;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(particle);
  }
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ===== HAMBURGER MENU =====
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });
}

// ===== COUNTER ANIMATIONS =====
function initCounters() {
  let started = false;

  function animateCounters() {
    if (started) return;
    const hero = document.getElementById('hero');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      started = true;
      _countersAnimated = true;
      const counters = document.querySelectorAll('[data-target]');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = Math.floor(current).toLocaleString() + (target >= 15 ? '+' : '');
        }, 16);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters(); // Check on load too
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.02,
    rootMargin: '0px 0px 40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }, parseInt(delay, 10) || 0);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe spec cards, ach cards, proc cards
  document.querySelectorAll('.spec-card, .ach-card, .proc-card, .testi-card, .qual-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });

  // Observe data-aos elements
  document.querySelectorAll('[data-aos]').forEach((el) => {
    const type = el.getAttribute('data-aos');
    const delay = el.getAttribute('data-delay') || 0;
    el.style.opacity = '0';

    if (type === 'fade-right') {
      el.style.transform = 'translateX(-40px)';
    } else if (type === 'fade-left') {
      el.style.transform = 'translateX(40px)';
    } else {
      el.style.transform = 'translateY(30px)';
    }
    el.style.transition = `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`;
    observer.observe(el);
  });
}

// ===== TESTIMONIALS SLIDER =====
function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  const prev = document.getElementById('testi-prev');
  const next = document.getElementById('testi-next');
  const dotsContainer = document.getElementById('testi-dots');

  if (!track || !prev || !next) return;

  let current = 0;
  let autoSlide;

  function getCards() {
    return track.querySelectorAll('.testi-card');
  }

  function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getCardWidth() {
    const cards = getCards();
    if (!cards.length) return 0;
    return cards[0].offsetWidth + 24; // card + gap
  }

  function goTo(idx) {
    const cards = getCards();
    const perView = getCardsPerView();
    const max = Math.max(0, cards.length - perView);
    current = Math.max(0, Math.min(idx, max));
    track.style.transform = `translateX(-${current * getCardWidth()}px)`;
    updateDots();
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.testi-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const cards = getCards();
    const perView = getCardsPerView();
    const count = Math.max(1, cards.length - perView + 1);
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => { goTo(i); resetAutoSlide(); });
      dotsContainer.appendChild(dot);
    }
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      const cards = getCards();
      const perView = getCardsPerView();
      const max = Math.max(0, cards.length - perView);
      goTo(current >= max ? 0 : current + 1);
    }, 5000);
  }

  prev.addEventListener('click', () => { goTo(current - 1); resetAutoSlide(); });
  next.addEventListener('click', () => { goTo(current + 1); resetAutoSlide(); });

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? goTo(current + 1) : goTo(current - 1); resetAutoSlide(); }
  });

  createDots();
  resetAutoSlide();
  window.addEventListener('resize', () => { createDots(); goTo(0); }, { passive: true });

  _testimonialsCtrl = {
    refresh() {
      createDots();
      goTo(0);
      resetAutoSlide();
    }
  };
}

// ===== PROCEDURE TABS =====
function bindProcedureTabHandlers() {
  const tabs = document.querySelectorAll('.proc-tab');
  const cards = document.querySelectorAll('.proc-card');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-tab');
      let visibleIdx = 0;

      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        const show = category === 'all' || cardCat === category;

        if (show) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          const delay = visibleIdx * 40;
          visibleIdx++;
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, delay);
        } else {
          card.classList.add('hidden');
        }
      });
    };
  });
}

function initProcedureTabs() {
  bindProcedureTabHandlers();
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ===== APPOINTMENT BOOKING SECTION =====
function initFormSubmit() {
  // Appointment form replaced by Google Calendar booking redirect
}

// ===== FAQ TOGGLE =====
function toggleFAQ(id) {
  const item = document.getElementById(id);
  if (!item) return;
  const wasOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(el => {
    el.classList.remove('open');
  });

  // Open current if it wasn't open
  if (!wasOpen) {
    item.classList.add('open');
  }
}

// ===== ACTIVE NAV LINK ON SCROLL =====
function initNavActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));
}

// ===== NAVBAR HIDE ON SCROLL DOWN =====
(function() {
  let lastScroll = 0;
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > lastScroll && currentScroll > 200) {
      // Scrolling down — don't hide (keep sticky behavior)
    }
    lastScroll = currentScroll;
  }, { passive: true });
})();

// ===== HERO PARALLAX SUBTLE =====
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    const overlay = hero.querySelector('.hero-bg-overlay');
    if (overlay) {
      overlay.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
  }
}, { passive: true });

// ===== CURSOR GLOW EFFECT (Desktop) =====
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(14,165,233,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== SPEC CARDS TILT EFFECT =====
function bindSpecCardTilt() {
  document.querySelectorAll('.spec-card').forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotX = -(y / rect.height) * 6;
      const rotY = (x / rect.width) * 6;
      card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      card.style.transition = 'transform 0.1s ease';
    };
    card.onmouseleave = () => {
      card.style.transform = '';
      card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    };
  });
}
bindSpecCardTilt();

console.log('%c\uD83C\uDFE5 Dr. Manish Ahuja | Director \u2013 Urology | Max Superspecialty Hospital, Mohali', 'color: #0ea5e9; font-size: 14px; font-weight: bold;');
