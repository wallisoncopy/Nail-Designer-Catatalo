
// Native Logic for Static HTML Page - Professional & Robust

const CHECKOUT_URL = 'https://pay.lowify.com.br/checkout?product_id=0MxFI5';

const femaleNames = [
  "Meire D.", "Juliana F.", "Patrícia R.", "Fernanda S.", "Larissa M.", 
  "Amanda K.", "Beatriz L.", "Camila O.", "Daniella G.", "Emanuelle V.",
  "Gabriele P.", "Heloísa C.", "Isabela N.", "Jéssica T.", "Kelly A.",
  "Vanessa P.", "Tatiana S.", "Renata B.", "Mônica F.", "Débora L.",
  "Lívia M.", "Letícia R.", "Bárbara G.", "Cristina A.", "Sabrina K."
];

// 1. Date and Countdown Logic
const initDynamicElements = () => {
  const dateEl = document.getElementById('current-date');
  const countdownEl = document.getElementById('countdown-timer');
  
  if (dateEl) {
    const today = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    dateEl.textContent = today;
  }

  let timeLeft = 894; // 14:54
  const timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      return;
    }
    timeLeft--;
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    if (countdownEl) {
      countdownEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
  }, 1000);
};

// 2. Purchase Notification Simulator
const triggerNotification = () => {
  const popup = document.getElementById('purchase-notification');
  const nameEl = document.getElementById('buyer-name');
  
  if (!popup || !nameEl) return;

  const randomName = femaleNames[Math.floor(Math.random() * femaleNames.length)];
  nameEl.textContent = randomName;
  
  popup.classList.remove('notification-hidden');
  popup.classList.add('notification-visible');
  
  setTimeout(() => {
    popup.classList.remove('notification-visible');
    popup.classList.add('notification-hidden');
  }, 4000);
};

// 3. Scroll Logic for Sticky CTA
const handleScroll = () => {
  const stickyCta = document.getElementById('sticky-mobile-cta');
  if (!stickyCta) return;

  if (window.scrollY > 500) {
    stickyCta.classList.remove('translate-y-full');
    stickyCta.classList.add('translate-y-0');
  } else {
    stickyCta.classList.remove('translate-y-0');
    stickyCta.classList.add('translate-y-full');
  }
};

/**
 * 4. Global Function Binding
 * Crucial for static HTML tags like <button onclick="handlePurchase()">
 * In ES modules, local variables aren't global. We must attach to window.
 */
(window as any).handlePurchase = function() {
  console.log('Iniciando redirecionamento para checkout...');
  try {
    const win = window.open(CHECKOUT_URL, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      // Fallback if popup is blocked
      window.location.href = CHECKOUT_URL;
    }
  } catch (e) {
    window.location.href = CHECKOUT_URL;
  }
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initDynamicElements();
  window.addEventListener('scroll', handleScroll, { passive: true });
  
  // Start simulation
  setTimeout(triggerNotification, 4000);
  setInterval(triggerNotification, 14000);
});
