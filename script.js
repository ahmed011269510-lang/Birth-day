// التنقل بين الشاشات
function goToStep(stepNumber) {
  document.querySelectorAll('.step').forEach((step) => {
    step.classList.remove('active');
  });

  const target = document.getElementById(`step-${stepNumber}`);
  if (target) {
    target.classList.add('active');
  }

  // إطلاق الكونفيتي في الشاشات الاحتفالية
  if (stepNumber === 4 || stepNumber === 9) {
    launchConfetti();
  }
}

// التفاعل مع التورتة والشمعة
function blowCandle() {
  const flame = document.getElementById('candle-flame');
  const title = document.getElementById('cake-title');
  const crown = document.getElementById('cake-crown');
  const hint = document.getElementById('secret-hint');
  const blowBtn = document.getElementById('blow-btn');
  const afterActions = document.getElementById('after-blow-actions');

  flame.classList.add('out');
  title.innerHTML = 'Happy Birthday, <span class="pink-italic">(name)!</span> 🎂';
  crown.classList.add('hidden');
  hint.classList.remove('hidden');
  blowBtn.classList.add('hidden');
  afterActions.classList.remove('hidden');

  launchConfetti();
}

function relightCandle() {
  const flame = document.getElementById('candle-flame');
  const title = document.getElementById('cake-title');
  const crown = document.getElementById('cake-crown');
  const hint = document.getElementById('secret-hint');
  const blowBtn = document.getElementById('blow-btn');
  const afterActions = document.getElementById('after-blow-actions');

  flame.classList.remove('out');
  title.innerHTML = 'Make a wish, <span class="pink-italic">Habiby</span>';
  crown.classList.remove('hidden');
  hint.classList.add('hidden');
  blowBtn.classList.remove('hidden');
  afterActions.classList.add('hidden');
}

// كشف الذكريات في ألبوم الصور
function toggleMemory(card, captionText) {
  card.classList.add('revealed');
  const caption = document.getElementById('memory-caption');
  caption.textContent = `"${captionText}"`;
}

// مشغل الموسيقى والأسطوانة الدوارة
const audio = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause-btn');
const vinylDisc = document.getElementById('vinyl-disc');
const seekBar = document.getElementById('seek-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const volumeBar = document.getElementById('volume-bar');

let isPlaying = false;

function togglePlay() {
  if (!isPlaying) {
    audio.play().catch(() => {
      // في حال عدم وجود ملف صوتي محلي، ستستمر الأسطوانة في الدوران كمحاكاة بصرية
    });
    isPlaying = true;
    playPauseBtn.textContent = '⏸';
    vinylDisc.classList.add('spinning');
  } else {
    audio.pause();
    isPlaying = false;
    playPauseBtn.textContent = '▶';
    vinylDisc.classList.remove('spinning');
  }
}

function skipTime(seconds) {
  if (!isNaN(audio.duration)) {
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
  }
}

audio.addEventListener('timeupdate', () => {
  if (!isNaN(audio.duration)) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    const remaining = audio.duration - audio.currentTime;
    durationTimeEl.textContent = `-${formatTime(remaining)}`;
  }
});

seekBar.addEventListener('input', () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  }
});

volumeBar.addEventListener('input', () => {
  audio.volume = volumeBar.value;
});

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// تفاعل زر No و Yes في السؤال الأخير
let noClickCount = 0;
const noTexts = ['Please? 🥺', 'Knew you would say yes!'];

function handleNoClick() {
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const sticker = document.getElementById('pleading-sticker');

  sticker.classList.remove('hidden');

  if (noClickCount < noTexts.length) {
    noBtn.textContent = noTexts[noClickCount];
    noClickCount++;
    // تكبير زر Yes تدريجياً
    const currentScale = 1 + noClickCount * 0.22;
    yesBtn.style.transform = `scale(${currentScale})`;
  } else {
    // عند الضغط مرة أخرى يتحول إلى موافقة
    acceptForever();
  }
}

function acceptForever() {
  goToStep(9);
}

// مؤثرات الكونفيتي (Confetti)
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti() {
  const colors = ['#ff4785', '#ff9ebb', '#ffffff', '#ffd166', '#f72585'];
  for (let i = 0; i < 95; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, index) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += 4;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();

    if (p.y > canvas.height) {
      particles.splice(index, 1);
    }
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();