/* ============================================================
   NovaSpark — script.js
   Interactions, Animations & Utilities
   ============================================================ */

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ── Navbar scroll effect ── */
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(13, 13, 26, 0.9)';
    nav.style.borderBottomColor = 'rgba(255,255,255,0.15)';
  } else {
    nav.style.background = 'rgba(13, 13, 26, 0.6)';
    nav.style.borderBottomColor = 'rgba(255,255,255,0.1)';
  }
});


/* ── Smooth anchor scrolling ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── Button click effects ── */
document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
  btn.addEventListener('click', function(e) {
    // Ripple effect
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255,255,255,0.25);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.5s ease-out forwards;
      pointer-events: none;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


/* ── Email form submission ── */
const emailInput = document.querySelector('.email-input');
const ctaBtn = document.querySelector('.cta-input-row .btn-primary');

if (ctaBtn && emailInput) {
  ctaBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    if (!email || !email.includes('@')) {
      emailInput.style.borderColor = 'rgba(252, 92, 92, 0.6)';
      emailInput.placeholder = 'Please enter a valid email';
      setTimeout(() => {
        emailInput.style.borderColor = '';
        emailInput.placeholder = 'your@email.com';
      }, 2000);
      return;
    }
    ctaBtn.textContent = '✓ You\'re on the list!';
    ctaBtn.style.background = 'linear-gradient(135deg, #4fd1c5, #38b2a3)';
    ctaBtn.disabled = true;
    emailInput.value = '';
    emailInput.placeholder = 'Thanks! We\'ll be in touch.';
    emailInput.disabled = true;
  });
}


/* ── Pricing buttons ── */
document.querySelectorAll('.price-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const planName = this.closest('.price-card').querySelector('.price-tag').textContent.trim();
    console.log(`Selected plan: ${planName}`);
    // Add your routing / modal logic here
  });
});


/* ── Animated counter for stats ── */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const isDecimal = target % 1 !== 0;

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = (isDecimal ? start.toFixed(1) : Math.floor(start)) + suffix;
  }, 16);
}

// Observe stats section
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger counter animations
        const statNums = document.querySelectorAll('.stat-num');
        const targets = [12000, 99.9, 4.9, 180];
        const suffixes = ['+', '%', '★', 'ms'];
        const prefixes = ['', '', '', ''];
        const formats = [
          (v) => Math.floor(v).toLocaleString() + 'K+',
          (v) => v.toFixed(1) + '%',
          (v) => v.toFixed(1) + '★',
          (v) => Math.floor(v) + 'ms'
        ];

        statNums.forEach((el, i) => {
          let start = 0;
          const target = targets[i];
          const duration = 1500;
          const steps = 60;
          const increment = target / steps;
          let count = 0;

          const timer = setInterval(() => {
            count++;
            start += increment;
            if (count >= steps) {
              start = target;
              clearInterval(timer);
            }
            el.textContent = formats[i](start);
          }, duration / steps);
        });

        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsBar);
}


/* ── Parallax blobs on mouse move ── */
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  const b1 = document.querySelector('.b1');
  const b2 = document.querySelector('.b2');
  const b3 = document.querySelector('.b3');

  if (b1) b1.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
  if (b2) b2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
  if (b3) b3.style.transform = `translate(${x * 1.2}px, ${y * 1.2}px)`;
});


/* ── Card tilt effect ── */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});


/* ── Nav CTA → scroll to CTA section ── */
const navCta = document.querySelector('.nav-cta');
if (navCta) {
  navCta.addEventListener('click', () => {
    const ctaSection = document.querySelector('#cta');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

console.log('%c NovaSpark ✦ ', 'background: linear-gradient(135deg,#7c5cfc,#4fd1c5); color: white; padding: 8px 16px; border-radius: 50px; font-size: 14px; font-weight: bold;');
console.log('%c Built with ❤️  — Modern SaaS Website Template', 'color: #8888aa; font-size: 12px;');
