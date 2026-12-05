/* ============ Preloader ============ */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
    setTimeout(() => preloader.remove(), 600);
  }, 1400);
});

/* ============ Dynamic Footer Year ============ */
document.getElementById('footerYear').textContent =
  'nouh.dev · secure · offline · ' + new Date().getFullYear();

/* ============ High-performance particle network background ============ */
(function() {
  const canvas = document.getElementById('canvas-bg');
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = 55;
  const maxDistance = 150;
  let mouse = { x: -1000, y: -1000 };
  let hue = 270;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', e => {
    if (e.touches[0]) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }
  }, { passive: true });
  resize();

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = Math.random() * 1.4 + 0.4;
      this.alpha = Math.random() * 0.5 + 0.15;
      this.hue = 260 + Math.random() * 60;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130 && dist > 0) {
        const force = (130 - dist) / 130;
        this.x -= (dx / dist) * force * 0.45;
        this.y -= (dy / dist) * force * 0.45;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 90%, 65%, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);

    hue = (hue + 0.2) % 360;

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const opacity = 1 - dist / maxDistance;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `hsla(${hue}, 85%, 60%, ${opacity * 0.3})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
})();

/* ============ Card 3D Tilt ============ */
(function() {
  const wrap = document.getElementById('tiltWrap');
  const card = document.querySelector('.card');
  if (!wrap || !card) return;

  wrap.addEventListener('mousemove', e => {
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  wrap.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
})();

/* ============ Glitch Title on Hover ============ */
(function() {
  const title = document.getElementById('glitchTitle');
  if (!title) return;
  title.addEventListener('mouseenter', () => {
    title.style.filter = 'drop-shadow(0 0 35px rgba(0, 242, 255, 0.7))';
  });
  title.addEventListener('mouseleave', () => {
    title.style.filter = 'drop-shadow(0 0 18px rgba(179, 136, 255, 0.35))';
  });
})();

/* ============ Typing Effect for Subtitle ============ */
(function() {
  const el = document.getElementById('typingSubtitle');
  const text = '17 years old · Algeria';
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, 55);
    }
  }
  setTimeout(type, 1600);
})();

/* ============ Scroll Reveal ============ */
(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ============ Interaction Logic ============ */
function copyValue(text, el) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast');
    toast.textContent = 'Copied: ' + text;
    toast.classList.add('show');

    // visual ripple on clicked field
    el.style.transform = 'scale(0.97)';
    setTimeout(() => el.style.transform = '', 150);

    setTimeout(() => toast.classList.remove('show'), 2000);
  }).catch(() => {
    // fallback for browsers without clipboard API
    alert('Copied: ' + text);
  });
}

function openLink(url) {
  window.location.href = url;
}

function handleKey(e, url) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openLink(url);
  }
}

function selectChip(el, key) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');

  const labels = {
    python: '🐍 Python',
    reverse: '🔍 Reverse Engineering',
    java: '☕ Java',
    cybersecurity: '🔒 Cybersecurity'
  };
  const domainValue = document.getElementById('domainValue');
  if (domainValue) domainValue.textContent = labels[key];

  // save preference
  try { localStorage.setItem('nouh_active_chip', key); } catch (e) {}
}

// Restore last active chip
(function() {
  try {
    const saved = localStorage.getItem('nouh_active_chip');
    if (saved) {
      const chips = document.querySelectorAll('.chip');
      chips.forEach(c => {
        if (c.getAttribute('onclick') && c.getAttribute('onclick').includes(saved)) {
          c.classList.add('active');
          const labels = {
            python: '🐍 Python',
            reverse: '🔍 Reverse Engineering',
            java: '☕ Java',
            cybersecurity: '🔒 Cybersecurity'
          };
          const domainValue = document.getElementById('domainValue');
          if (domainValue) domainValue.textContent = labels[saved];
        }
      });
    }
  } catch (e) {}
})();
