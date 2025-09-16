// Suppression de la classe no-js
document.documentElement.classList.remove('no-js');

// Menu mobile
const btn = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
}

// Preloader
window.addEventListener('load', () => {
  document.querySelector('.preloader')?.classList.add('hidden');
});

// Animation d'apparition des éléments au scroll (CSS pure)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, observerOptions);

// Observer tous les éléments avec la classe 'reveal'
document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

// Effet magnétique sur les boutons
document.querySelectorAll('.magnet').forEach(m => {
  m.addEventListener('mousemove', (e) => {
    const r = m.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    m.style.transform = `translate(${x*0.1}px, ${y*0.1}px)`;
  });
  m.addEventListener('mouseleave', () => m.style.transform = 'translate(0,0)');
});

// Effet de rotation sur les cartes
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -3;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 3;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = 'rotateX(0) rotateY(0)');
});

// Animation de la barre de progression de la timeline
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.tbar');
      if (bar) {
        const progress = Math.min(1, entry.intersectionRatio * 2);
        bar.style.background = `linear-gradient(var(--accent) ${progress*100}%, #2b2b2b ${progress*100}%)`;
      }
    }
  });
}, { threshold: [0, 0.25, 0.5, 0.75, 1] });

const timeline = document.querySelector('.timeline');
if (timeline) {
  timelineObserver.observe(timeline);
}

// Animation de couleur au scroll
const colorScrollEl = document.querySelector('.color-scroll');
if (colorScrollEl) {
  const colorScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const progress = Math.max(0, Math.min(1, entry.intersectionRatio * 2));
      colorScrollEl.style.setProperty('--p', (progress * 100).toFixed(1));
    });
  }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] });
  
  colorScrollObserver.observe(colorScrollEl);
}

// Compte à rebours
function updateCountdown() {
  // Date du spectacle : 26 septembre 2025 à 19h30
  const eventDate = new Date('2025-09-26T19:30:00').getTime();
  const now = new Date().getTime();
  const timeLeft = eventDate - now;

  if (timeLeft > 0) {
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
  } else {
    // Le spectacle a commencé ou est terminé
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
  }
}

// Mettre à jour le compte à rebours toutes les secondes
setInterval(updateCountdown, 1000);
updateCountdown(); // Appel initial

// Pop-up teaser (placeholder)
function showTeaserPopup() {
  // Cette fonction sera appelée par l'équipe vidéo
  console.log('Teaser popup ready for integration');
}

// Galerie avec effet de zoom
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.transform = 'scale(1.05)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'scale(1)';
  });
});