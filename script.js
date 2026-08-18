/* ==========================================================================
   PERSONALIZED BIRTHDAY WEBSITE — SCRIPT
   Edit the CONFIG block below to personalize the entire experience.
   No other code needs to change to customize names, photos, music or text.
   ========================================================================== */

const CONFIG = {
  birthdayName: "Keerthana",
  senderName: "Your sweet Husband Vishnu",
  birthdayDate: "27 October",

  heroTitle: "Happy Birthday, Keerthana 🎂🌹",
  heroSubtitle: "Are you excited for today's surprise?",

  // Optional looping instrumental background music (leave as-is if you don't have one —
  // the music button quietly disables itself when this file doesn't exist).
  musicFile: "assets/birthday-music.mp3",

  // A short personal voice message — played on demand from a tap-to-play bubble
  // in the final surprise section (not looped, unlike the background music above).
  voiceNoteFile: "assets/birthday-message.mp3",
  voiceNoteLabel: "A little voice note, just for you 🎙️❤️",

  photos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo3.jpg",
    "assets/photo4.jpg",
    "assets/photo5.jpg"
  ],

  roseMessage: "You deserve all the beautiful things in the world ❤️",

  // Use \n\n between paragraphs. The first line is shown as the greeting.
  letterMessage:
    "Dear My Wife, Queen & Little Princess 🫅🌹,\n\n" +
    "Happy Birthday to someone who makes my world truly special!\n\n" +
    "You bring happiness, beautiful memories and warmth into my life, every single day.\n\n" +
    "I hope your birthday is filled with smiles, love, laughter and everything you wish for.\n\n" +
    "Thank you for being you.",

  letterSignature: "With love,\nYour cute Husband Vishnu ❤️",

  finalHeading: "Happy Birthday, My Queen Keerthu ❤️",

  finalMessage:
    "Happy Birthday! You are someone truly special to me. I hope this day brings you endless happiness, beautiful memories and everything your heart wishes for. ❤️"
};

/* ==========================================================================
   APPLICATION STATE
   ========================================================================== */
const STATE = {
  currentStep: 0,
  balloonsPopped: 0,
  totalBalloons: 4,
  candleBlown: false,
  bouquetOpened: false,
  letterOpened: false,
  letterFullyRevealed: false,
  giftOpened: false,
  musicStarted: false,
  musicPlaying: false,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

/* ==========================================================================
   INIT
   ========================================================================== */
function init() {
  applyConfig();
  setupCustomCursor();
  setupRippleButtons();
  setupParticleField();
  setupProgressObserver();

  setupLanding();
  setupBalloons();
  setupCandle();
  setupBouquet();
  setupEnvelope();
  setupGift();
  setupKeywordUnlock();
  setupMusicPlayer();
  setupVoiceNote();

  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();
}

/* ==========================================================================
   CONFIG APPLICATION — populate DOM with personalized content
   ========================================================================== */
function applyConfig() {
  document.title = `Happy Birthday, ${CONFIG.birthdayName} ❤️`;

  const dateEl = document.getElementById('dateEyebrow');
  if (dateEl) dateEl.textContent = CONFIG.birthdayDate ? `Today is your day · ${CONFIG.birthdayDate}` : "Today is your day";

  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.textContent = CONFIG.heroTitle;

  const heroSub = document.getElementById('heroSubtitle');
  if (heroSub) heroSub.textContent = CONFIG.heroSubtitle;

  const roseMsg = document.getElementById('roseMessage');
  if (roseMsg) roseMsg.textContent = CONFIG.roseMessage;

  const finalHeading = document.getElementById('finalHeading');
  if (finalHeading) finalHeading.textContent = CONFIG.finalHeading;

  const finalMessageText = document.getElementById('finalMessageText');
  if (finalMessageText) finalMessageText.textContent = CONFIG.finalMessage;

  const finalSignature = document.getElementById('finalSignature');
  if (finalSignature) finalSignature.textContent = `— ${CONFIG.senderName}`;

  const voiceLabel = document.getElementById('voiceLabel');
  if (voiceLabel && CONFIG.voiceNoteLabel) voiceLabel.textContent = CONFIG.voiceNoteLabel;

  const voiceSource = document.querySelector('#voiceAudio source');
  if (voiceSource) voiceSource.src = CONFIG.voiceNoteFile;
  const voiceAudioEl = document.getElementById('voiceAudio');
  if (voiceAudioEl) voiceAudioEl.load();

  // Letter content built from CONFIG (progressive reveal targets these lines)
  buildLetterContent();

  // Final photo gallery
  buildFinalPhotos();

  // Music source
  const audioSource = document.querySelector('#bgMusic source');
  if (audioSource) audioSource.src = CONFIG.musicFile;
  const bgMusic = document.getElementById('bgMusic');
  if (bgMusic) bgMusic.load();
}

function buildLetterContent() {
  const container = document.getElementById('letterContent');
  if (!container) return;
  container.innerHTML = '';

  const paragraphs = CONFIG.letterMessage.split('\n\n').filter(Boolean);
  paragraphs.forEach((para, i) => {
    const p = document.createElement('p');
    p.className = 'line' + (i === 0 ? ' greeting' : '');
    p.textContent = para;
    container.appendChild(p);
  });

  const sign = document.createElement('p');
  sign.className = 'line sign';
  sign.textContent = CONFIG.letterSignature;
  container.appendChild(sign);
}

function buildFinalPhotos() {
  const gallery = document.getElementById('finalPhotos');
  if (!gallery) return;
  gallery.innerHTML = '';
  const tilts = [-6, 3, -3, 6, -4, 4];
  (CONFIG.photos || []).forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `A cherished memory photo ${i + 1}`;
    img.style.setProperty('--tilt', `${tilts[i % tilts.length]}deg`);
    // If the photo is missing, hide it gracefully rather than showing a broken icon
    img.onerror = () => { img.style.display = 'none'; };
    gallery.appendChild(img);
  });
}

/* ==========================================================================
   CUSTOM CURSOR
   ========================================================================== */
function setupCustomCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor || window.matchMedia('(hover: none)').matches) return;

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.classList.add('active');
  });
  window.addEventListener('mouseleave', () => cursor.classList.remove('active'));

  const interactive = 'button, a, input, .balloon, .bouquet-stage, .envelope-wrap, .gift-box-btn';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactive)) cursor.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactive)) cursor.classList.remove('hover');
  });
}

/* ==========================================================================
   RIPPLE EFFECT ON BUTTONS
   ========================================================================== */
function setupRippleButtons() {
  document.querySelectorAll('.ripple').forEach((btn) => {
    btn.style.position = btn.style.position || 'relative';
    btn.addEventListener('click', (e) => {
      if (btn.disabled) return;
      const rect = btn.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });
}

/* ==========================================================================
   AMBIENT PARTICLE FIELD (hearts / petals / sparkles drifting on canvas)
   ========================================================================== */
let particleCtx, particleCanvas, particles = [];
function setupParticleField() {
  particleCanvas = document.getElementById('particle-canvas');
  if (!particleCanvas) return;
  particleCtx = particleCanvas.getContext('2d');
  resizeCanvases();

  const glyphs = ['❤', '✦', '❀'];
  const colors = ['#e6a3b8', '#d4af7a', '#c9b3e6'];
  const count = STATE.reducedMotion ? 0 : (window.innerWidth < 640 ? 14 : 26);

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      size: 8 + Math.random() * 10,
      speed: 0.15 + Math.random() * 0.35,
      drift: (Math.random() - 0.5) * 0.4,
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.15 + Math.random() * 0.35,
      angle: Math.random() * Math.PI * 2
    });
  }
  if (!STATE.reducedMotion) requestAnimationFrame(animateParticles);
}

function animateParticles() {
  if (!particleCtx) return;
  particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  particles.forEach((p) => {
    p.y -= p.speed;
    p.x += p.drift;
    p.angle += 0.01;
    if (p.y < -20) { p.y = particleCanvas.height + 20; p.x = Math.random() * particleCanvas.width; }
    particleCtx.save();
    particleCtx.globalAlpha = p.opacity;
    particleCtx.fillStyle = p.color;
    particleCtx.font = `${p.size}px serif`;
    particleCtx.fillText(p.glyph, p.x, p.y);
    particleCtx.restore();
  });
  requestAnimationFrame(animateParticles);
}

function resizeCanvases() {
  if (particleCanvas) {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }
  if (confettiCanvas) {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
}

/* ==========================================================================
   PROGRESS RAIL — highlight current step as user scrolls through pages
   ========================================================================== */
function setupProgressObserver() {
  const pages = document.querySelectorAll('.page');
  const railItems = document.querySelectorAll('.progress-rail li');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
        const step = parseInt(entry.target.dataset.step, 10);
        STATE.currentStep = step;
        railItems.forEach((li) => {
          const liStep = parseInt(li.dataset.step, 10);
          li.classList.toggle('active', liStep === step);
          li.classList.toggle('done', liStep < step);
        });
      }
    });
  }, { threshold: [0.5] });

  pages.forEach((page) => observer.observe(page));
}

function goToStep(index) {
  const target = document.getElementById(`page-${index}`);
  if (target) target.scrollIntoView({ behavior: STATE.reducedMotion ? 'auto' : 'smooth' });
}

/* ==========================================================================
   PAGE 1 — LANDING / START JOURNEY
   ========================================================================== */
function setupLanding() {
  const beginBtn = document.getElementById('beginBtn');
  if (!beginBtn) return;
  beginBtn.addEventListener('click', startJourney);
}

function startJourney() {
  // Start music only after a real user interaction (browser autoplay policy + spec requirement)
  startMusic();
  goToStep(1);
}

/* ==========================================================================
   PAGE 2 — BALLOONS
   ========================================================================== */
function setupBalloons() {
  const balloons = document.querySelectorAll('.balloon');
  balloons.forEach((balloon) => {
    balloon.addEventListener('click', () => popBalloon(balloon));
  });
}

function popBalloon(balloonEl) {
  if (balloonEl.classList.contains('popped')) return;

  balloonEl.classList.add('pop-anim');
  spawnPopParticles(balloonEl);
  playTone('pop');

  setTimeout(() => {
    balloonEl.classList.add('popped');
  }, 90);

  STATE.balloonsPopped++;
  updateBalloonCounter();
  checkBalloons();
}

function updateBalloonCounter() {
  const counter = document.getElementById('balloonCounter');
  if (counter) counter.textContent = `${STATE.balloonsPopped} / ${STATE.totalBalloons}`;
}

function checkBalloons() {
  if (STATE.balloonsPopped >= STATE.totalBalloons) {
    const revealText = document.getElementById('balloonRevealText');
    if (revealText) {
      revealText.classList.add('show');
    }
    // Automatically transition to the next surprise, giving time to enjoy the reveal
    setTimeout(() => goToStep(2), 1600);
  }
}

function spawnPopParticles(balloonEl) {
  const rect = balloonEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ['#e6a3b8', '#7c2942', '#d4af7a', '#e9e0f5', '#fff'];

  for (let i = 0; i < 18; i++) {
    const particle = document.createElement('div');
    particle.className = 'pop-particle';
    particle.style.left = cx + 'px';
    particle.style.top = cy + 'px';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 70;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    particle.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
    ], { duration: 550 + Math.random() * 250, easing: 'cubic-bezier(.22,.61,.36,1)' })
      .onfinish = () => particle.remove();
  }
}

/* ==========================================================================
   PAGE 3 — CANDLE / WISH
   ========================================================================== */
function setupCandle() {
  const blowBtn = document.getElementById('blowBtn');
  const continueBtn = document.getElementById('candleContinueBtn');
  if (blowBtn) blowBtn.addEventListener('click', () => blowCandle());
  if (continueBtn) continueBtn.addEventListener('click', () => goToStep(3));

  // Attempt microphone-based blow detection as the primary interaction.
  // Falls back silently to the button if permission is denied or unsupported.
  tryMicBlowDetection();
}

function tryMicBlowDetection() {
  const hint = document.getElementById('candleHint');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (hint) hint.textContent = 'Tap the button below to blow the candle';
    return;
  }

  navigator.mediaDevices.getUserMedia({ audio: true })
    .then((stream) => {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      if (hint) hint.textContent = 'Blow into your microphone to blow out the candle 🌬️';

      let stopped = false;
      function checkVolume() {
        if (stopped || STATE.candleBlown) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 55) { // blow threshold
          stopped = true;
          blowCandle();
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        requestAnimationFrame(checkVolume);
      }
      checkVolume();
    })
    .catch(() => {
      // Permission denied or unavailable — the manual button remains fully functional.
      if (hint) hint.textContent = 'Tap the button below to blow the candle';
    });
}

function blowCandle() {
  if (STATE.candleBlown) return;
  STATE.candleBlown = true;

  const flame = document.getElementById('flameGroup');
  const smoke = document.getElementById('candleSmoke');
  const sparkles = document.getElementById('candleSparkles');
  const blowBtn = document.getElementById('blowBtn');
  const wishMade = document.getElementById('wishMade');
  const continueBtn = document.getElementById('candleContinueBtn');

  if (flame) flame.classList.add('out');
  if (smoke) smoke.classList.add('show');
  if (blowBtn) blowBtn.style.display = 'none';

  spawnSparkles(sparkles);
  playTone('chime');

  setTimeout(() => {
    if (wishMade) wishMade.classList.add('show');
    if (continueBtn) continueBtn.disabled = false;
  }, 700);
}

function spawnSparkles(container) {
  if (!container) return;
  container.classList.add('show');
  container.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 60;
    spark.style.setProperty('--spark-end', `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 30}px)`);
    spark.style.left = '50%';
    spark.style.top = '30%';
    spark.style.animationDelay = (Math.random() * 0.3) + 's';
    container.appendChild(spark);
  }
}

/* ==========================================================================
   PAGE 4 — ROSE BOUQUET
   ========================================================================== */
function setupBouquet() {
  const continueBtn = document.getElementById('bouquetContinueBtn');
  const stage = document.getElementById('bouquetStage');
  if (continueBtn) continueBtn.addEventListener('click', () => openBouquet());
  if (stage) {
    // Build floating petal elements used on hover (see CSS .petal-float .pf)
    const petalFloat = document.getElementById('petalFloat');
    if (petalFloat) {
      for (let i = 0; i < 4; i++) {
        const pf = document.createElement('span');
        pf.className = 'pf';
        petalFloat.appendChild(pf);
      }
    }
  }
}

function openBouquet() {
  STATE.bouquetOpened = true;
  goToStep(4);
}

/* ==========================================================================
   PAGE 5 — ENVELOPE / LETTER
   ========================================================================== */
function setupEnvelope() {
  const wrap = document.getElementById('envelopeWrap');
  const continueBtn = document.getElementById('letterContinueBtn');
  if (wrap) {
    wrap.addEventListener('click', openEnvelope);
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
    });
  }
  if (continueBtn) continueBtn.addEventListener('click', () => goToStep(5));
}

function openEnvelope() {
  if (STATE.letterOpened) return;
  STATE.letterOpened = true;

  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('envelopeHint');
  envelope.classList.add('opened');
  if (hint) hint.textContent = 'Reading your letter...';
  playTone('paper');

  spawnHeartBurst(envelope);

  setTimeout(() => revealLetter(), 700);
}

function revealLetter() {
  const lines = document.querySelectorAll('#letterContent .line');
  let delay = 0;
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add('show');
      if (i === lines.length - 1) {
        STATE.letterFullyRevealed = true;
        const continueBtn = document.getElementById('letterContinueBtn');
        if (continueBtn) continueBtn.disabled = false;
        const hint = document.getElementById('envelopeHint');
        if (hint) hint.textContent = 'With all my love';
      }
    }, delay);
    delay += 550;
  });
}

function spawnHeartBurst(anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement('div');
    heart.textContent = '❤';
    heart.style.cssText = `position:fixed; left:${cx}px; top:${cy}px; color:#e6a3b8; font-size:${14 + Math.random() * 14}px; pointer-events:none; z-index:200;`;
    document.body.appendChild(heart);
    const dx = (Math.random() - 0.5) * 200;
    const dy = -100 - Math.random() * 140;
    heart.animate([
      { transform: 'translate(0,0) scale(0.6)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(1)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 400, easing: 'cubic-bezier(.22,.61,.36,1)' })
      .onfinish = () => heart.remove();
  }
}

/* ==========================================================================
   PAGE 6 — FINAL GIFT
   ========================================================================== */
function setupGift() {
  const giftBox = document.getElementById('giftBox');
  if (giftBox) giftBox.addEventListener('click', () => openGift());
}

function openGift() {
  if (STATE.giftOpened) return;
  STATE.giftOpened = true;

  const giftBox = document.getElementById('giftBox');
  const finalReveal = document.getElementById('finalReveal');
  const giftHint = document.getElementById('giftHint');

  giftBox.classList.add('shake');
  playTone('pop');

  setTimeout(() => {
    giftBox.classList.remove('shake');
    giftBox.classList.add('opened');
    startConfetti();
    playTone('chime');

    if (giftHint) giftHint.textContent = 'Happy Birthday! 🎉';

    setTimeout(() => {
      finalReveal.classList.add('show');
      finalReveal.scrollIntoView({ behavior: STATE.reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }, 500);
  }, 380);
}

/* ==========================================================================
   KEYWORD UNLOCK INTERACTION
   ========================================================================== */
function setupKeywordUnlock() {
  const input = document.getElementById('keywordInput');
  const unlockBtn = document.getElementById('unlockBtn');
  if (!unlockBtn) return;

  unlockBtn.addEventListener('click', () => unlockBirthday());
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); unlockBirthday(); }
    });
  }
}

function unlockBirthday() {
  const input = document.getElementById('keywordInput');
  const feedback = document.getElementById('keywordFeedback');
  const shareMessage = document.getElementById('shareMessage');
  const value = (input?.value || '').trim().toLowerCase();

  if (value === 'birthday') {
    if (feedback) {
      feedback.textContent = 'Your birthday surprise is unlocked! ❤️';
      feedback.classList.remove('error');
    }
    if (shareMessage) shareMessage.classList.add('show');
    startConfetti(60);
    if (input) input.disabled = true;
    const unlockBtn = document.getElementById('unlockBtn');
    if (unlockBtn) unlockBtn.disabled = true;
  } else {
    if (feedback) {
      feedback.textContent = 'Type "Birthday" to unlock your surprise ✨';
      feedback.classList.add('error');
    }
    if (input) {
      input.animate([
        { transform: 'translateX(0)' }, { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }
      ], { duration: 300 });
    }
  }
}

/* ==========================================================================
   VOICE NOTE PLAYER — tap-to-play personal birthday voice message
   (separate from the looping background music above)
   ========================================================================== */
function setupVoiceNote() {
  const wrap = document.getElementById('voiceNoteWrap');
  const btn = document.getElementById('voicePlayBtn');
  const audio = document.getElementById('voiceAudio');
  const waveform = document.getElementById('voiceWaveform');
  const durationEl = document.getElementById('voiceDuration');
  if (!wrap || !btn || !audio || !waveform) return;

  // Build a small animated waveform out of bars (purely decorative, no audio analysis needed)
  const barCount = 26;
  for (let i = 0; i < barCount; i++) {
    const bar = document.createElement('span');
    bar.className = 'voice-bar';
    bar.style.setProperty('--h', `${20 + Math.random() * 70}%`);
    bar.style.setProperty('--d', `${(Math.random() * 0.8).toFixed(2)}s`);
    waveform.appendChild(bar);
  }

  audio.addEventListener('loadedmetadata', () => {
    if (isFinite(audio.duration) && durationEl) durationEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    if (isFinite(audio.duration) && audio.duration > 0 && durationEl) {
      const remaining = Math.max(0, audio.duration - audio.currentTime);
      durationEl.textContent = formatTime(remaining);
    }
  });

  audio.addEventListener('ended', () => {
    btn.classList.remove('playing');
    waveform.classList.remove('playing');
    btn.setAttribute('aria-label', 'Play voice message');
    if (isFinite(audio.duration)) durationEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('error', () => {
    // Voice note file missing — hide the whole bubble so nothing looks broken.
    wrap.style.display = 'none';
  });

  btn.addEventListener('click', () => {
    if (audio.paused) {
      // Pause the background music while the voice note plays, for clarity
      const bgMusic = document.getElementById('bgMusic');
      if (bgMusic && !bgMusic.paused) bgMusic.pause();

      audio.play().then(() => {
        btn.classList.add('playing');
        waveform.classList.add('playing');
        btn.setAttribute('aria-label', 'Pause voice message');
      }).catch(() => {});
    } else {
      audio.pause();
      btn.classList.remove('playing');
      waveform.classList.remove('playing');
      btn.setAttribute('aria-label', 'Play voice message');
    }
  });
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/* ==========================================================================
   MUSIC PLAYER
   ========================================================================== */
function setupMusicPlayer() {
  const toggleBtn = document.getElementById('musicToggle');
  const muteBtn = document.getElementById('muteToggle');
  const audio = document.getElementById('bgMusic');
  if (!toggleBtn || !audio) return;

  toggleBtn.addEventListener('click', () => toggleMusic());

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      muteBtn.setAttribute('aria-pressed', String(audio.muted));
      muteBtn.querySelector('.icon-vol-on').style.display = audio.muted ? 'none' : 'block';
      muteBtn.querySelector('.icon-vol-off').style.display = audio.muted ? 'block' : 'none';
    });
  }

  audio.addEventListener('error', () => {
    // Gracefully degrade — the rest of the site remains fully usable without music.
    toggleBtn.setAttribute('disabled', 'true');
    toggleBtn.style.opacity = '0.4';
    toggleBtn.setAttribute('aria-label', 'Music unavailable');
  });
}

function startMusic() {
  if (STATE.musicStarted) return;
  STATE.musicStarted = true;
  const audio = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('musicToggle');
  if (!audio) return;

  audio.volume = 0.55;
  const playPromise = audio.play();
  if (playPromise && playPromise.then) {
    playPromise.then(() => {
      STATE.musicPlaying = true;
      if (toggleBtn) {
        toggleBtn.classList.add('playing');
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleBtn.setAttribute('aria-label', 'Pause music');
      }
    }).catch(() => {
      // Autoplay blocked or file missing — user can still use the play button manually.
      STATE.musicPlaying = false;
    });
  }
}

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('musicToggle');
  if (!audio) return;

  if (!STATE.musicStarted) { startMusic(); return; }

  if (STATE.musicPlaying) {
    audio.pause();
    STATE.musicPlaying = false;
    if (toggleBtn) {
      toggleBtn.classList.remove('playing');
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Play music');
    }
  } else {
    audio.play().then(() => {
      STATE.musicPlaying = true;
      if (toggleBtn) {
        toggleBtn.classList.add('playing');
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleBtn.setAttribute('aria-label', 'Pause music');
      }
    }).catch(() => {});
  }
}

/* ==========================================================================
   GLOBAL CONFETTI (canvas based, used for balloon pop finale + final gift)
   ========================================================================== */
let confettiCanvas, confettiCtx, confettiPieces = [], confettiRunning = false;
function startConfetti(count = 120) {
  confettiCanvas = confettiCanvas || document.getElementById('confettiCanvas');
  if (!confettiCanvas) return;
  confettiCtx = confettiCtx || confettiCanvas.getContext('2d');
  resizeCanvases();

  if (STATE.reducedMotion) return; // respect reduced motion preference — skip heavy animation

  const colors = ['#e6a3b8', '#7c2942', '#d4af7a', '#e9e0f5', '#fff8f1', '#d1839e'];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * confettiCanvas.height * 0.4,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      life: 0,
      maxLife: 220 + Math.random() * 80
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  if (!confettiCtx) return;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((p) => {
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.life * 0.05) * 0.6;
    p.rotation += p.rotationSpeed;
    p.life++;

    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
    if (p.shape === 'rect') {
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    }
    confettiCtx.restore();
  });

  confettiPieces = confettiPieces.filter((p) => p.life < p.maxLife && p.y < confettiCanvas.height + 40);

  if (confettiPieces.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

/* ==========================================================================
   LIGHTWEIGHT SOUND EFFECTS (Web Audio API — no external files required)
   ========================================================================== */
let sharedAudioCtx = null;
function getAudioCtx() {
  if (!sharedAudioCtx) {
    sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return sharedAudioCtx;
}

function playTone(type) {
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;

    if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.12);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.16);
    }

    if (type === 'chime') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.1 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + i * 0.1); osc.stop(now + i * 0.1 + 0.65);
      });
    }

    if (type === 'paper') {
      const bufferSize = ctx.sampleRate * 0.2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = 0.06;
      noise.connect(gain).connect(ctx.destination);
      noise.start(now);
    }
  } catch (e) {
    // Web Audio unsupported or blocked — silently skip sound effects.
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', init);
