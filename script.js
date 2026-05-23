/* ================================================================
   GIRIDHARA REDDY — PORTFOLIO SCRIPT
   Handles: Navbar, Typing Effect, Scroll Animations,
            Skill Bars, Hamburger Menu, Back to Top
================================================================ */

// ----------------------------------------------------------------
// 1. NAVBAR — shrink on scroll + active link highlighting
// ----------------------------------------------------------------
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link:not(.nav-cta)');
const sections  = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Add "scrolled" class once user has scrolled 50px
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active nav link based on scroll position
  const scrollPos = window.scrollY + 120; // offset for fixed navbar height

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // Show / hide back-to-top button
  toggleBackToTop();
});


// ----------------------------------------------------------------
// 2. HAMBURGER MENU — mobile nav toggle
// ----------------------------------------------------------------
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu when a link is clicked (mobile)
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  }
});


// ----------------------------------------------------------------
// 3. TYPING EFFECT — cycles through roles in hero section
// ----------------------------------------------------------------
const roles = [
  'Backend Developer',
  'Python Engineer',
  'Data Analyst',
  'FastAPI Specialist',
  'Problem Solver',
];

let roleIndex   = 0;  // which role we're on
let charIndex   = 0;  // which character within the role
let isDeleting  = false;
const typedEl   = document.getElementById('typed-text');

function typeLoop() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    // Add one character
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      // Pause at end before deleting
      setTimeout(() => { isDeleting = true; typeLoop(); }, 1800);
      return;
    }
  } else {
    // Remove one character
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting  = false;
      roleIndex   = (roleIndex + 1) % roles.length;
    }
  }

  // Speed: deleting is faster than typing
  const speed = isDeleting ? 60 : 100;
  setTimeout(typeLoop, speed);
}

// Start typing after hero animation completes
setTimeout(typeLoop, 1200);


// ----------------------------------------------------------------
// 4. SCROLL REVEAL — fade-in sections as they enter viewport
// ----------------------------------------------------------------
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Small stagger for sibling elements
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target); // reveal once
      }
    });
  },
  {
    threshold:  0.12,   // trigger when 12% of element is visible
    rootMargin: '0px 0px -60px 0px',
  }
);

// Add staggered delays to sibling reveals
document.querySelectorAll('.section, .section-dark').forEach(section => {
  const children = section.querySelectorAll('.reveal');
  children.forEach((child, i) => {
    child.dataset.delay = i * 100; // 100ms stagger per child
  });
});

revealEls.forEach(el => revealObserver.observe(el));


// ----------------------------------------------------------------
// 5. SKILL BARS — animate fill when skills section enters view
// ----------------------------------------------------------------
const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill      = entry.target;
        const targetW   = fill.dataset.width + '%';

        // Small delay so the section's reveal animation finishes first
        setTimeout(() => {
          fill.style.width = targetW;
        }, 300);

        barObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.3 }
);

barFills.forEach(fill => barObserver.observe(fill));


// ----------------------------------------------------------------
// 6. BACK TO TOP BUTTON
// ----------------------------------------------------------------
const backToTopBtn = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ----------------------------------------------------------------
// 7. SMOOTH ANCHOR SCROLL — override default jump behaviour
//    (handles offset for fixed navbar height)
// ----------------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return; // skip empty hashes

    e.preventDefault();

    const target = document.querySelector(href);
    if (!target) return;

    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});


// ----------------------------------------------------------------
// 8. NAVBAR LINK HOVER — subtle underline draw effect via JS class
// ----------------------------------------------------------------
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.2s ease';
  });
});


// ----------------------------------------------------------------
// 9. PROJECT CARD — tilt effect on mouse move (desktop only)
// ----------------------------------------------------------------
if (window.matchMedia('(min-width: 769px)').matches) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const midX   = rect.width  / 2;
      const midY   = rect.height / 2;

      // Max tilt: ±6 degrees
      const rotateX = ((y - midY) / midY) * -5;
      const rotateY = ((x - midX) / midX) *  5;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
}


// ----------------------------------------------------------------
// 10. CERT CARDS — subtle shimmer on hover
// ----------------------------------------------------------------
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.background = 'var(--bg-card-hover)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.background = '';
  });
});


// ----------------------------------------------------------------
// 11. EDUCATION CARDS — score counter animation
// ----------------------------------------------------------------
function animateScore(el, target) {
  const duration = 1200;
  const start    = performance.now();
  const from     = 0;

  function update(time) {
    const elapsed  = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = (from + (parseFloat(target) - from) * ease).toFixed(1);
    el.textContent = current + '%';
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Observe education section to trigger counter
const scoreEls = document.querySelectorAll('.score-value');

const scoreObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = el.textContent.replace('%', '');
        animateScore(el, target);
        scoreObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.6 }
);

scoreEls.forEach(el => scoreObserver.observe(el));


// ----------------------------------------------------------------
// 12. CONSOLE EASTER EGG — for fellow developers who inspect 😊
// ----------------------------------------------------------------
console.log('%c👋 Hey there, fellow developer!', 'color: #00d4aa; font-size: 18px; font-weight: bold;');
console.log('%cYou found the source. Like what you see?', 'color: #8ba8c8; font-size: 13px;');
console.log('%c📧 saragadagiridharareddy@gmail.com', 'color: #00d4aa; font-size: 13px;');
