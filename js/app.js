// ===== Dancing Cat App =====

// 상태 관리
const state = {
  isPlaying: false,
  speed: 'normal', // 'slow' | 'normal' | 'fast'
};

// DOM 요소
const catWrapper = document.getElementById('cat-wrapper');
const playBtn = document.getElementById('btn-play');
const speedBtns = document.querySelectorAll('.btn-speed');
const statusText = document.getElementById('status-text');
const discoBall = document.getElementById('disco-ball');
const stageEl = document.getElementById('stage');

// ===== 재생/정지 토글 =====
function togglePlay() {
  state.isPlaying = !state.isPlaying;
  updateUI();
}

// ===== 속도 변경 =====
function setSpeed(speed) {
  state.speed = speed;

  // 속도 클래스 제거 후 적용
  stageEl.classList.remove('speed-slow', 'speed-fast');
  if (speed === 'slow') stageEl.classList.add('speed-slow');
  if (speed === 'fast') stageEl.classList.add('speed-fast');

  // 버튼 활성화
  speedBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.speed === speed);
  });
}

// ===== UI 업데이트 =====
function updateUI() {
  if (state.isPlaying) {
    catWrapper.classList.add('dancing');
    catWrapper.classList.remove('paused');
    playBtn.textContent = '⏸ 정지';
    playBtn.setAttribute('aria-label', '애니메이션 정지');
    statusText.textContent = '🎶 고양이가 춤추는 중...';
    discoBall.classList.add('spinning');
  } else {
    catWrapper.classList.remove('dancing');
    catWrapper.classList.add('paused');
    playBtn.textContent = '▶ 댄스 시작!';
    playBtn.setAttribute('aria-label', '애니메이션 시작');
    statusText.textContent = '클릭하면 고양이가 춤춰요 🐱';
    discoBall.classList.remove('spinning');
  }
}

// ===== 별 배경 생성 =====
function createStars() {
  const starsContainer = document.getElementById('stars');
  const count = 60;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
    star.style.width = star.style.height = (Math.random() * 3 + 1) + 'px';
    starsContainer.appendChild(star);
  }
}

// ===== 키보드 접근성 =====
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
    togglePlay();
  }
});

// ===== 이벤트 리스너 연결 =====
playBtn.addEventListener('click', togglePlay);

speedBtns.forEach(btn => {
  btn.addEventListener('click', () => setSpeed(btn.dataset.speed));
});

// ===== 초기화 =====
createStars();
setSpeed('normal');
updateUI();
