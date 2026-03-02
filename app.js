// ── SCROLL REVEAL ─────────────────────────────────────
document.querySelectorAll('.reveal').forEach(el => el.classList.add('hidden'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.remove('hidden');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── TOPBAR SCROLL ─────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('topbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ── FAQ ACCORDION ─────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', function () {
    const item = this.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ── MODAL + CALENDLY ──────────────────────────────────
let calendlyLoaded = false;

function openModal(e) {
  if (e) e.preventDefault();
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  // Tracking Meta Pixel
  if (typeof fbq !== 'undefined') fbq('track', 'InitiateCheckout');
  // Tracking GA4
  if (typeof gtag !== 'undefined') gtag('event', 'open_booking_modal', { event_category: 'conversion' });

  if (!calendlyLoaded) {
    if (typeof Calendly !== 'undefined') {
      initCalendly();
    } else {
      const interval = setInterval(() => {
        if (typeof Calendly !== 'undefined') {
          clearInterval(interval);
          initCalendly();
        }
      }, 200);
    }
  }
}

function initCalendly() {
  calendlyLoaded = true;
  Calendly.initInlineWidget({
    url: 'https://calendly.com/coachcamille/appel-decouverte?hide_gdpr_banner=1&primary_color=6A8A67&background_color=fdfaf6&text_color=3d3028',
    parentElement: document.getElementById('calendly-embed'),
  });
  setTimeout(() => {
    document.getElementById('calendly-loader').style.display = 'none';
    document.getElementById('calendly-embed').style.display = 'block';
  }, 900);
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modal')) closeModal();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeExitPopup(); } });

// ── WHATSAPP TOOLTIP ──────────────────────────────────
const waBtn = document.getElementById('whatsapp-btn');
const waTooltip = document.getElementById('wa-tooltip');
if (waBtn) {
  waBtn.addEventListener('mouseenter', () => { waTooltip.style.opacity = '1'; });
  waBtn.addEventListener('mouseleave', () => { waTooltip.style.opacity = '0'; });
  // Montre le tooltip automatiquement après 8 secondes
  setTimeout(() => {
    waTooltip.style.opacity = '1';
    setTimeout(() => { waTooltip.style.opacity = '0'; }, 4000);
  }, 8000);
}

// ── EXIT INTENT POPUP ─────────────────────────────────
let exitShown = false;
let timeOnPage = 0;
const timeInterval = setInterval(() => { timeOnPage++; }, 1000);

// Déclencheur 1 : Mouvement vers le haut de la page (départ)
document.addEventListener('mouseleave', (e) => {
  if (e.clientY < 20 && !exitShown && timeOnPage > 15) {
    showExitPopup();
  }
});

// Déclencheur 2 : Inactivité de 90 secondes sur mobile
let inactivityTimer;
function resetInactivity() {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    if (!exitShown && timeOnPage > 30) showExitPopup();
  }, 90000);
}
['touchstart', 'scroll', 'click'].forEach(ev => document.addEventListener(ev, resetInactivity));
resetInactivity();

function showExitPopup() {
  exitShown = true;
  clearInterval(timeInterval);
  const popup = document.getElementById('exit-popup');
  popup.style.display = 'flex';
  // Tracking
  if (typeof fbq !== 'undefined') fbq('track', 'ViewContent', { content_name: 'exit_intent_popup' });
  if (typeof gtag !== 'undefined') gtag('event', 'exit_intent_shown', { event_category: 'engagement' });
}

function closeExitPopup() {
  document.getElementById('exit-popup').style.display = 'none';
}

function submitExitLead() {
  const email = document.getElementById('exit-email').value;
  if (!email || !email.includes('@')) {
    document.getElementById('exit-email').style.borderColor = 'var(--rose-dark)';
    return;
  }
  // Tracking conversion lead
  if (typeof fbq !== 'undefined') fbq('track', 'Lead', { content_name: 'exit_intent_quiz' });
  if (typeof gtag !== 'undefined') gtag('event', 'generate_lead', { event_category: 'conversion', value: 1 });

  // Feedback visuel
  const btn = document.querySelector('#exit-popup button[onclick="submitExitLead()"]');
  btn.textContent = '✓ Envoyé ! Vérifie ta boîte mail.';
  btn.style.background = 'var(--sage)';
  setTimeout(closeExitPopup, 2500);
}

// ── WHATSAPP ANIMATION CSS ────────────────────────────
const waStyle = document.createElement('style');
waStyle.textContent = `
  @keyframes waBounce {
    0%,100%{transform:scale(1);}
    50%{transform:scale(1.15);}
  }
`;
document.head.appendChild(waStyle);
