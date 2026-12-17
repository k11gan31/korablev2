// ===== PARTICLES =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : -10;
    this.size = Math.random() * 1.8 + 0.4;
    this.speedY = Math.random() * 0.4 + 0.15;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.35 + 0.08;
    this.life = Math.random() * 200 + 100;
    this.age = 0;
    // subtle color variation: ash / bio / gold dust
    const r = Math.random();
    if (r < 0.7) {
      this.color = `rgba(180, 190, 175, ${this.opacity})`;
    } else if (r < 0.9) {
      this.color = `rgba(42, 106, 156, ${this.opacity * 0.7})`;
    } else {
      this.color = `rgba(196, 163, 90, ${this.opacity * 0.6})`;
    }
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.age++;

    // slight mouse attraction
    if (mouse.x !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        this.x -= dx * 0.008;
        this.y -= dy * 0.008;
      }
    }

    if (this.y > canvas.height + 10 || this.age > this.life) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 18000));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}
initParticles();
window.addEventListener('resize', initParticles);

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== OPEN DOSSIER =====
const openBtn = document.getElementById('openDossier');
const dossier = document.getElementById('dossier');
const sideNav = document.getElementById('sideNav');

openBtn.addEventListener('click', () => {
  dossier.classList.remove('hidden');
  dossier.classList.add('revealed');
  sideNav.classList.add('visible');
  setTimeout(() => {
    dossier.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
});

// ===== AWARD FLIP =====
document.querySelectorAll('.award-card').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

// ===== SCROLL REVEAL =====
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

sections.forEach((sec) => observer.observe(sec));

// ===== ACTIVE NAV =====
const navLinks = document.querySelectorAll('.side-nav a');

function updateActiveNav() {
  const scrollY = window.scrollY + window.innerHeight * 0.35;
  let current = '';

  document.querySelectorAll('[id]').forEach((el) => {
    if (el.offsetTop <= scrollY) {
      current = el.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// smooth nav click already handled by CSS scroll-behavior
