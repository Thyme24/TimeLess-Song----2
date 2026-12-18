// ─────────────────────────────────────────
//  PLAYLIST DATA
//  เพิ่ม/ลบเพลงได้ที่นี่เลย
// ─────────────────────────────────────────
const playlist = [
  {
    title:       "Timeless",
    artist:      "The Weeknd & Playboi Carti",
    album:       "Hurry Up Tomorrow",
    src:         "The Weeknd Playboi Carti - Timeless.mp3",
    art:         "TimeLess.PNG",
    artFallback: "https://via.placeholder.com/380/0a0a1a/ffffff?text=Timeless",
    video:       "TimeLessBackGround.mp4",
  },
  {
    title:       "Rockstar",
    artist:      "Post Malone ft. 21 Savage",
    album:       "beerbongs & bentleys",
    src:         "Post Malone - Rockstar ft. 21 Savage.mp3",
    art:         "Rockstar.PNG",            // ใส่ชื่อไฟล์รูปปกของคุณ
    artFallback: "https://via.placeholder.com/380/1a0a0a/ffffff?text=Rockstar",
    video:       "RockstarBackground.mp4", // ใส่ชื่อไฟล์วิดีโอของคุณ (หรือใช้ไฟล์เดิมก็ได้)
  },
];

// ─────────────────────────────────────────
//  DOM REFS
// ─────────────────────────────────────────
const audio         = document.getElementById('mainaudio');
const bgVideo       = document.getElementById('bgVideo');
const player        = document.getElementById('player');
const progressFill  = document.getElementById('progressFill');
const progressTrack = document.getElementById('progressTrack');
const timeElapsed   = document.getElementById('timeElapsed');
const timeDuration  = document.getElementById('timeDuration');
const artImg        = document.getElementById('artImg');
const titleEl       = document.getElementById('songTitle');
const artistEl      = document.getElementById('songArtist');
const albumEl       = document.getElementById('songAlbum');
const dotsEl        = document.getElementById('dots');

// ─────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────
let currentIndex = 0;

// ─────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────
function fmt(s) {
  if (isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

// ─────────────────────────────────────────
//  LOAD SONG — เปลี่ยนเพลง + UI ทั้งหมด
// ─────────────────────────────────────────
function loadSong(index, autoplay = false) {
  const song = playlist[index];

  // อัปเดต UI ข้อมูลเพลง
  titleEl.textContent  = song.title;
  artistEl.textContent = song.artist;
  albumEl.textContent  = song.album;

  // สลับรูปปก (fade)
  artImg.style.opacity = '0';
  setTimeout(() => {
    artImg.src = song.art;
    artImg.onerror = () => { artImg.src = song.artFallback; };
    artImg.style.opacity = '1';
  }, 200);

  // สลับวิดีโอพื้นหลัง
  bgVideo.style.opacity = '0';
  setTimeout(() => {
    bgVideo.src = song.video;
    bgVideo.load();
    bgVideo.play().catch(() => {}); // autoplay วิดีโอ (muted)
    bgVideo.style.opacity = '1';
  }, 300);

  // โหลดเพลง
  audio.src = song.src;
  audio.load();
  progressFill.style.width = '0%';
  timeElapsed.textContent  = '0:00';
  timeDuration.textContent = '0:00';

  if (autoplay) {
    audio.play().then(() => {
      player.classList.add('playing');
    }).catch(() => {});
  } else {
    player.classList.remove('playing');
  }

  // อัปเดต dots
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
}

// ─────────────────────────────────────────
//  PLAY / PAUSE
// ─────────────────────────────────────────
function togglePlay() {
  if (audio.paused) {
    audio.play();
    bgVideo.play();
    player.classList.add('playing');
  } else {
    audio.pause();
    bgVideo.pause();
    player.classList.remove('playing');
  }
}

// ─────────────────────────────────────────
//  NEXT / PREV
// ─────────────────────────────────────────
function nextSong() {
  currentIndex = (currentIndex + 1) % playlist.length;
  loadSong(currentIndex, true);
}

function prevSong() {
  // ถ้าเล่นผ่านไปแล้ว 3 วินาที → restart เพลงเดิม
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentIndex, true);
}

// ─────────────────────────────────────────
//  SEEK ± 5s
// ─────────────────────────────────────────
function seekBack()    { audio.currentTime = Math.max(0, audio.currentTime - 5); }
function seekForward() { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5); }

// ─────────────────────────────────────────
//  PROGRESS BAR
// ─────────────────────────────────────────
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = pct + '%';
  timeElapsed.textContent  = fmt(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  timeDuration.textContent = fmt(audio.duration);
});

// เมื่อเพลงจบ → เล่นเพลงถัดไปอัตโนมัติ
audio.addEventListener('ended', nextSong);

progressTrack.addEventListener('click', (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const pos  = (e.clientX - rect.left) / rect.width;
  audio.currentTime = pos * (audio.duration || 0);
});

// ─────────────────────────────────────────
//  BUILD DOTS
// ─────────────────────────────────────────
playlist.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => {
    currentIndex = i;
    loadSong(i, !audio.paused); // ถ้ากำลังเล่นอยู่ → autoplay เพลงใหม่
  });
  dotsEl.appendChild(dot);
});

// ─────────────────────────────────────────
//  KEYBOARD SHORTCUTS
// ─────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space')       { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowRight')  { seekForward(); }
  if (e.code === 'ArrowLeft')   { seekBack(); }
});

// ─────────────────────────────────────────
//  INIT — โหลดเพลงแรก
// ─────────────────────────────────────────
loadSong(0);