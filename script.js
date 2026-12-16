const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const video = document.getElementById('anniversary-video');
const overlay = document.getElementById('welcome-overlay');
const enterBtn = document.getElementById('enter-btn');
let isPlaying = false;

// 1. Entrance Curtain + Auto Start Music & Confetti
enterBtn.addEventListener('click', () => {
  overlay.classList.add('hidden');
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = '⏸ Pause Music';
  }).catch(() => {
    musicBtn.textContent = '🎵 Play Music';
  });
  launchConfetti();
});

// Toggle Music
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = '🎵 Play Music';
  } else {
    bgMusic.play();
    musicBtn.textContent = '⏸ Pause Music';
  }
  isPlaying = !isPlaying;
});

// Pause background song while watching the video
video.addEventListener('play', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = '🎵 Play Music';
    isPlaying = false;
  }
});

// 2. Live Time Counter Since 16/12/2025
const weddingDate = new Date('2025-12-16T00:00:00');
function updateTimer() {
  const now = new Date();
  const diff = Math.max(0, now - weddingDate);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateTimer, 1000);
updateTimer();

// 3. Generate 10 Flip Cards for Samir & Sumana
const memories = [
  { img: 'pic (3).JPG', title: 'The Beginning', note: 'Where Samir & Sumana officially started forever on 16.12.2025.' },
  { img: 'pic (2).JPG', title: 'Pure Joy', note: 'Smiles that light up every room you both walk into.' },
  { img: 'pic (1).JPG', title: 'Side by Side', note: 'Hand in hand through every season of life.' },
  { img: 'pic (4).JPG', title: 'Golden Moments', note: 'Laughter that echoes long after the day ends.' },
  { img: 'pic (5).JPG', title: 'Best Friends', note: 'Partners in crime first, soulmates always.' },
  { img: 'pic (6).JPG', title: 'Unforgettable Day', note: 'A snapshot of pure happiness and love.' },
  { img: 'pic (7).JPG', title: 'Together Always', note: 'Every ordinary moment becomes special with you two.' },
  { img: 'pic (8).JPG', title: 'Sweet Memories', note: '365 days down, a lifetime of adventures ahead.' },
  { img: 'pic (9).JPG', title: 'Endless Love', note: 'A bond built on trust, care, and respect.' },
  { img: 'pic (10).JPG', title: 'Year One Complete', note: 'Cheers to Samir & Sumana on your 1st Anniversary!' }
];

const photoGrid = document.getElementById('photo-grid');
memories.forEach((item, index) => {
  const card = document.createElement('div');
  card.className = 'flip-card';
  card.innerHTML = `
    <div class="flip-inner">
      <div class="flip-front">
        <img src="${item.img}" alt="Samir & Sumana Memory ${index + 1}">
        <span class="card-badge">Tap to flip ✨</span>
      </div>
      <div class="flip-back">
        <h4>${item.title}</h4>
        <p>${item.note}</p>
        <button class="zoom-btn" onclick="openLightbox(event, '${item.img}')">🔍 Full Photo</button>
      </div>
    </div>
  `;
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  photoGrid.appendChild(card);
});

// 4. Lightbox & Envelope
function openLightbox(e, src) {
  e.stopPropagation();
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

function toggleEnvelope() {
  document.getElementById('envelope').classList.toggle('open');
}

// 5. Guest Wishes Wall
const wishForm = document.getElementById('wish-form');
const wishesList = document.getElementById('wishes-list');

wishForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const message = document.getElementById('wish-text').value.trim();
  if (!name || !message) return;

  const item = document.createElement('div');
  item.className = 'wish-item';
  item.innerHTML = `<strong>${name}</strong><p>${message}</p>`;
  wishesList.prepend(item);

  const formData = new FormData(wishForm);
  if (formData.get('access_key') !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
  }

  wishForm.reset();
  launchConfetti();
});

// 6. Floating Glittering Stars & Flowers
setInterval(() => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = ['✨', '🌸', '💖', '🥂', '⭐'][Math.floor(Math.random() * 5)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (Math.random() * 12 + 14) + 'px';
  el.style.animationDuration = (Math.random() * 4 + 5) + 's';
  document.getElementById('particles-container').appendChild(el);
  setTimeout(() => el.remove(), 9000);
}, 550);

// 7. Confetti Burst Effect
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let confettiPieces = [];
function launchConfetti() {
  const colors = ['#f6d365', '#ff6b9d', '#ffffff', '#fda085', '#ffd700'];
  for (let i = 0; i < 110; i++) {
    confettiPieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 14,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 100
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.25;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    if (p.life <= 0) confettiPieces.splice(idx, 1);
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

document.getElementById('celebrate-btn').addEventListener('click', launchConfetti);

// 5. Guest Wishes Wall (Persists after refresh using localStorage)
const wishForm = document.getElementById('wish-form');
const wishesList = document.getElementById('wishes-list');
const STORAGE_KEY = 'samir_sumana_wishes';

// Helper to render a single wish card
function renderWish(name, message) {
  const item = document.createElement('div');
  item.className = 'wish-item';
  const strong = document.createElement('strong');
  strong.textContent = name;
  const p = document.createElement('p');
  p.textContent = message;
  item.append(strong, p);
  wishesList.prepend(item);
}

// Load saved wishes when the page opens/refreshes
const savedWishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
savedWishes.forEach(w => renderWish(w.name, w.message));

wishForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const message = document.getElementById('wish-text').value.trim();
  if (!name || !message) return;

  // 1. Display on page
  renderWish(name, message);

  // 2. Save to browser storage so it survives refresh
  savedWishes.push({ name, message });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedWishes));

  // 3. Send via Web3Forms if access key is configured
  const formData = new FormData(wishForm);
  if (formData.get('access_key') !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
  }

  wishForm.reset();
  launchConfetti();
});
