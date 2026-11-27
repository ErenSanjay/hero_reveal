/**
 * Kannada Antyakshari Celebration - Kannada Rajyotsava Theme
 * True Random Shuffling: Independent Random Pairing of Destinations & Heroes
 */

document.addEventListener('DOMContentLoaded', () => {
  // The 8 Iconic Karnataka Destinations
  const destinations = [
    {
      id: 'mysore_palace',
      nameKn: 'ಮೈಸೂರು ಅರಮನೆ',
      nameEn: 'Mysuru Palace',
      subKn: 'ಐತಿಹಾಸಿಕ ಅರಮನೆ ನಗರಿ',
      image: 'images/Mysuru_Palace.jpeg'
    },
    {
      id: 'hampi',
      nameKn: 'ಹಂಪಿ ವಿರೂಪಾಕ್ಷ',
      nameEn: 'Hampi Virupaksha',
      subKn: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ಗತವೈಭವ',
      image: 'images/hampi.jpg'
    },
    {
      id: 'gol_gumbaz',
      nameKn: 'ಗೋಲ್ ಗುಂಬಜ್',
      nameEn: 'Gol Gumbaz',
      subKn: 'ವಿಜಯಪುರದ ಪಿಸುಗುಟ್ಟುವ ಕಮಾನು',
      image: 'images/Gol_Gumbaz_Karnataka.jpg'
    },
    {
      id: 'belur',
      nameKn: 'ಬೇಲೂರು ಚೆನ್ನಕೇಶವ',
      nameEn: 'Belur Chennakeshava',
      subKn: 'ಹೊಯ್ಸಳ ಶಿಲ್ಪಕಲೆಯ ಬೆರಗು',
      image: 'images/beluru_chennakeshava.jpg'
    },
    {
      id: 'halebeedu',
      nameKn: 'ಹಳೇಬೀಡು ಹೊಯ್ಸಳೇಶ್ವರ',
      nameEn: 'Halebeedu Temple',
      subKn: 'ಶಿಲೆಯಲ್ಲಿ ಅರಳಿದ ಕಾವ್ಯ',
      image: 'images/halebeedu.jpg'
    },
    {
      id: 'jog_falls',
      nameKn: 'ಜೋಗ್ ಜಲಪಾತ',
      nameEn: 'Jog Falls',
      subKn: 'ಶಿವಮೊಗ್ಗದ ಜಗತ್ಪ್ರಸಿದ್ಧ ಜಲಧಾರೆ',
      image: 'images/Jogfalls.jpeg'
    },
    {
      id: 'badami',
      nameKn: 'ಬಾದಾಮಿ ಗುಹೆಗಳು',
      nameEn: 'Badami Cave Temples',
      subKn: 'ಚಾಲುಕ್ಯ ವಾಸ್ತುಶಿಲ್ಪದ ಹೆಮ್ಮೆ',
      image: 'images/badami.webp'
    },
    {
      id: 'mangaluru',
      nameKn: 'ಮಂಗಳೂರು ಕರಾವಳಿ',
      nameEn: 'Mangaluru Coast',
      subKn: 'ತುಳುನಾಡಿನ ಕಡಲತೀರ ಸಂಸ್ಕೃತಿ',
      image: 'images/manglore.jpg'
    }
  ];

  // The 8 Kannada Movie Heroes
  const heroes = [
    {
      id: 'rajkumar',
      nameKn: 'ಡಾ. ರಾಜ್‌ಕುಮಾರ್',
      nameEn: 'Dr. Rajkumar',
      titleKn: 'ನಟ ಸಾರ್ವಭೌಮ',
      subtitle: 'ಅಣ್ಣಾವ್ರು • Natasaarvabhouma',
      image: 'images/heroes/raj.jpg',
      fallback: 'images/heroes/hero_1_rajkumar.svg'
    },
    {
      id: 'vishnuvardhan',
      nameKn: 'ಡಾ. ವಿಷ್ಣುವರ್ಧನ್',
      nameEn: 'Vishnuvardhan',
      titleKn: 'ಸಾಹಸ ಸಿಂಹ',
      subtitle: 'ದಾದಾ • Sahasa Simha',
      image: 'images/heroes/vishnu.jpg',
      fallback: 'images/heroes/hero_2_vishnuvardhan.svg'
    },
    {
      id: 'ravichandran',
      nameKn: 'ವಿ. ರವಿಚಂದ್ರನ್',
      nameEn: 'V. Ravichandran',
      titleKn: 'ಕ್ರೇಜಿ ಸ್ಟಾರ್',
      subtitle: 'ಕನಸುಗಾರ • Dream Merchant',
      image: 'images/heroes/v_ravichandran.avif',
      fallback: 'images/heroes/hero_3_ravichandran.svg'
    },
    {
      id: 'darshan',
      nameKn: 'ದರ್ಶನ್ ತೂಗುದೀಪ',
      nameEn: 'Darshan Thoogudeepa',
      titleKn: 'ಡಿ ಬಾಸ್',
      subtitle: 'D Boss • Challenging Star',
      image: 'images/heroes/dboss.jpg',
      fallback: 'images/heroes/hero_4_darshan.svg'
    },
    {
      id: 'sudeep',
      nameKn: 'ಕಿಚ್ಚ ಸುದೀಪ್',
      nameEn: 'Kichcha Sudeep',
      titleKn: 'ಅಭಿನಯ ಚಕ್ರವರ್ತಿ',
      subtitle: 'ಕಿಚ್ಚ • Baadshah',
      image: 'images/heroes/sudeep.jpg',
      fallback: 'images/heroes/hero_5_sudeep.svg'
    },
    {
      id: 'puneeth',
      nameKn: 'ಪುನೀತ್ ರಾಜ್‌ಕುಮಾರ್',
      nameEn: 'Puneeth Rajkumar',
      titleKn: 'ಪವರ್ ಸ್ಟಾರ್ • ಅಪ್ಪು',
      subtitle: 'ಕರ್ನಾಟಕ ರತ್ನ • Power Star',
      image: 'images/heroes/puneeth.jpg',
      fallback: 'images/heroes/hero_6_puneeth.svg'
    },
    {
      id: 'yash',
      nameKn: 'ಯಶ್',
      nameEn: 'Yash',
      titleKn: 'ರಾಕಿಂಗ್ ಸ್ಟಾರ್',
      subtitle: 'ರಾಕಿ ಭಾಯ್ • Rocking Star',
      image: 'images/heroes/yash.jpg',
      fallback: 'images/heroes/hero_7_yash.svg'
    },
    {
      id: 'ganesh',
      nameKn: 'ಗಣೇಶ್',
      nameEn: 'Ganesh',
      titleKn: 'ಗೋಲ್ಡನ್ ಸ್ಟಾರ್',
      subtitle: 'ಕಾಮಿಡಿ ಕಿಂಗ್ • Golden Star',
      image: 'images/heroes/ganesh.jpg',
      fallback: 'images/heroes/hero_8_ganesh.svg'
    }
  ];

  // DOM Elements
  const gridContainer = document.getElementById('cardsGrid');
  const revealedCountEl = document.getElementById('revealedCount');
  const btnReset = document.getElementById('btnReset');
  const btnSound = document.getElementById('btnSound');
  const soundIcon = document.getElementById('soundIcon');
  const soundText = document.getElementById('soundText');

  let activeCards = [];
  let revealedCount = 0;
  let soundEnabled = true;

  // Fisher-Yates Random Shuffle
  function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Generate completely random pairing between destinations and hidden heroes
  function generateRandomCards() {
    const shuffledDestinations = shuffleArray(destinations);
    const shuffledHeroes = shuffleArray(heroes);

    return shuffledDestinations.map((dest, idx) => ({
      slotNumber: idx + 1,
      destination: dest,
      hero: shuffledHeroes[idx] // Random hero behind this destination!
    }));
  }

  // Web Audio Synthesizer (Zero Dependencies, Offline)
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Festive Chime on Card Reveal
  function playFestiveChime() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const notes = [349.23, 440.00, 523.25, 659.25, 783.99, 1046.50];
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.9);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.0);
      });
    } catch (e) {
      console.warn('Audio chime error:', e);
    }
  }

  // Card Ruffle / Deck Shuffle Sound
  function playShuffleSound() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      for (let i = 0; i < 8; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180 + Math.random() * 260, now + i * 0.06);

        gain.gain.setValueAtTime(0.08, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.14);
      }
    } catch (e) {
      console.warn('Shuffle sound error:', e);
    }
  }

  // Render the Cards
  function renderCards(cardsToRender) {
    gridContainer.innerHTML = '';
    revealedCount = 0;
    updateCounter();

    cardsToRender.forEach((item) => {
      const cardScene = document.createElement('div');
      cardScene.className = 'card-scene';

      const card = document.createElement('div');
      card.className = 'card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Card ${item.slotNumber}: ${item.destination.nameEn}. Click to reveal hero.`);

      card.innerHTML = `
        <!-- FRONT FACE: Karnataka Destination -->
        <div class="card-face card-front">
          <div class="destination-img-wrapper">
            <img 
              src="${item.destination.image}" 
              alt="${item.destination.nameEn}" 
              class="destination-img" 
              loading="lazy"
            />
          </div>
          <div class="front-gradient-overlay"></div>

          <div class="front-header-badge">
            <span class="card-number">ಕಾರ್ಡ್ ${item.slotNumber}</span>
            <span class="karnataka-tag">ಕರ್ನಾಟಕ ವೈಭವ</span>
          </div>

          <div class="front-info-panel">
            <h3 class="place-name-kannada">${item.destination.nameKn}</h3>
            <p class="place-name-english">${item.destination.nameEn}</p>
            <div class="reveal-prompt">
              <span>ನಾಯಕನನ್ನು ನೋಡಿ</span>
              <span>✨</span>
            </div>
          </div>
        </div>

        <!-- BACK FACE: Revealed Kannada Movie Hero (Randomly assigned) -->
        <div class="card-face card-back">
          <div class="back-header-badge">
            <span class="hero-number-pill">#${item.slotNumber} ಕನ್ನಡ ನಾಯಕ</span>
            <span class="revealed-tag"><span>★</span> ಬಹಿರಂಗ</span>
          </div>

          <div class="hero-photo-container">
            <img 
              src="${item.hero.image}" 
              alt="${item.hero.nameEn}" 
              class="hero-img"
              onerror="if(this.src!=='${item.hero.fallback}'){this.src='${item.hero.fallback}';}"
            />
          </div>

          <div class="hero-info-panel">
            <div class="hero-title-kannada">${item.hero.titleKn}</div>
            <h3 class="hero-name-kannada">${item.hero.nameKn}</h3>
            <div class="hero-name-english">${item.hero.nameEn}</div>
            <div class="hero-subtitle">${item.hero.subtitle}</div>
          </div>

          <div class="sparkle-flare"></div>
        </div>
      `;

      // Handle Card Reveal
      const handleReveal = () => {
        if (!card.classList.contains('revealed')) {
          card.classList.add('shuffling-reveal');

          setTimeout(() => {
            card.classList.remove('shuffling-reveal');
            card.classList.add('revealed');
            revealedCount++;
            updateCounter();

            playFestiveChime();
            triggerCardConfetti(card);
          }, 180);
        }
      };

      card.addEventListener('click', handleReveal);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleReveal();
        }
      });

      cardScene.appendChild(card);
      gridContainer.appendChild(cardScene);
    });
  }

  function updateCounter() {
    if (revealedCountEl) {
      revealedCountEl.textContent = `${revealedCount} / 8`;
    }
  }

  // Reset and Shuffle: Generates a fresh random hero behind every destination!
  function resetAndShuffleCards() {
    const scenes = document.querySelectorAll('.card-scene');
    const cards = document.querySelectorAll('.card');

    // 1. Flip all open cards back to front
    cards.forEach((card) => {
      card.classList.remove('revealed');
    });

    // 2. Play sound and trigger card deck shuffle animation
    playShuffleSound();
    scenes.forEach((scene, idx) => {
      scene.style.animationDelay = `${(idx % 4) * 0.08}s`;
      scene.classList.add('deck-shuffle');
    });

    // 3. Generate brand new randomized pairings for destinations & heroes!
    setTimeout(() => {
      activeCards = generateRandomCards();
      renderCards(activeCards);

      // Re-trigger brief shuffle settle animation
      const newScenes = document.querySelectorAll('.card-scene');
      newScenes.forEach((scene) => {
        scene.classList.add('deck-shuffle');
        setTimeout(() => {
          scene.classList.remove('deck-shuffle');
        }, 700);
      });
    }, 450);
  }

  if (btnReset) {
    btnReset.addEventListener('click', resetAndShuffleCards);
  }

  // Sound Toggle
  if (btnSound) {
    btnSound.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) {
        soundIcon.textContent = '🔊';
        soundText.textContent = 'ಧ್ವನಿ: ಚಾಲ್ತಿ (On)';
        playFestiveChime();
      } else {
        soundIcon.textContent = '🔇';
        soundText.textContent = 'ಧ್ವನಿ: ಮೌನ (Muted)';
      }
    });
  }

  // ==========================================================================
  // Confetti Particle Engine
  // ==========================================================================
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const confettiColors = ['#FFD200', '#D32F2F', '#FFD700', '#FFA000', '#B71C1C', '#FFE082', '#FFFFFF'];

  class ConfettiParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 3;
      this.gravity = 0.22;
      this.drag = 0.96;
      this.size = Math.random() * 9 + 6;
      this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 12;
      this.opacity = 1;
      this.fade = Math.random() * 0.015 + 0.012;
      this.shape = Math.random() > 0.4 ? 'rect' : 'circle';
    }

    update() {
      this.vx *= this.drag;
      this.vy *= this.drag;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotSpeed;
      this.opacity -= this.fade;
    }

    draw(context) {
      if (this.opacity <= 0) return;
      context.save();
      context.globalAlpha = Math.max(0, this.opacity);
      context.translate(this.x, this.y);
      context.rotate((this.rotation * Math.PI) / 180);
      context.fillStyle = this.color;

      if (this.shape === 'rect') {
        context.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
      } else {
        context.beginPath();
        context.arc(0, 0, this.size / 3, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }
  }

  function triggerCardConfetti(cardElement) {
    const rect = cardElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 48; i++) {
      particles.push(new ConfettiParticle(centerX, centerY));
    }

    if (!animationId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw(ctx);
      if (p.opacity <= 0 || p.y > canvas.height) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0) {
      animationId = requestAnimationFrame(animateConfetti);
    } else {
      animationId = null;
    }
  }

  // Initial Load: Generate a random pairing right from the start
  activeCards = generateRandomCards();
  renderCards(activeCards);
});
