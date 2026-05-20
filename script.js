// ============ SIDEBAR TOGGLE ============
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeSidebar = document.getElementById('closeSidebar');

function openMenu() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
}

function closeMenu() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

if (hamburger) hamburger.addEventListener('click', openMenu);
if (closeSidebar) closeSidebar.addEventListener('click', closeMenu);
if (overlay) overlay.addEventListener('click', closeMenu);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// ============ GENRE DATA ============
const genres = [
  {
    name: "Pop",
    color: "#ff6b9d",
    description: "Pop music is short for 'popular music'. It's catchy, easy to sing along to, and usually has a strong beat with simple melodies. It often dominates the charts.",
    artists: "Taylor Swift, Michael Jackson, Ariana Grande, Bruno Mars"
  },
  {
    name: "Rock",
    color: "#ee5a6f",
    description: "Rock is loud, energetic, and built around electric guitars, bass, and drums. It started in the 1950s and has many sub-styles like punk, metal, and indie.",
    artists: "The Beatles, Queen, Led Zeppelin, Foo Fighters"
  },
  {
    name: "Hip-Hop",
    color: "#feca57",
    description: "Hip-hop combines rapping (rhythmic speech) with beats. It started in 1970s New York and has become one of the most popular genres in the world.",
    artists: "Kendrick Lamar, Drake, Eminem, Jay-Z"
  },
  {
    name: "Jazz",
    color: "#48dbfb",
    description: "Jazz was born in early 1900s America. It features improvisation — musicians make up parts on the spot — with swinging rhythms and complex harmonies.",
    artists: "Louis Armstrong, Miles Davis, Ella Fitzgerald, John Coltrane"
  },
  {
    name: "Classical",
    color: "#a29bfe",
    description: "Classical music spans centuries — from Bach and Mozart to modern composers. It's known for orchestras, sheet music, and intricate compositions.",
    artists: "Mozart, Beethoven, Bach, Tchaikovsky"
  },
  {
    name: "Electronic",
    color: "#1dd1a1",
    description: "Electronic music is made with synthesizers, computers, and drum machines. It includes house, techno, dubstep, and EDM played at festivals worldwide.",
    artists: "Daft Punk, Calvin Harris, Skrillex, Deadmau5"
  },
  {
    name: "Country",
    color: "#ffa502",
    description: "Country music tells stories about everyday life, love, and home. It comes from American folk traditions and often features acoustic guitars, fiddles, and banjos.",
    artists: "Dolly Parton, Johnny Cash, Luke Combs, Carrie Underwood"
  },
  {
    name: "R&B",
    color: "#7158e2",
    description: "R&B stands for 'Rhythm and Blues'. It's smooth, soulful, and emotional, often focused on vocals and groove. It's the foundation of many modern pop sounds.",
    artists: "Beyoncé, The Weeknd, Stevie Wonder, SZA"
  }
];

const genreGrid = document.getElementById('genreGrid');
if (genreGrid) {
  genres.forEach((g, i) => {
    const tile = document.createElement('div');
    tile.className = 'genre-tile';
    tile.style.background = `linear-gradient(135deg, ${g.color}, ${shadeColor(g.color, -20)})`;
    tile.textContent = g.name;
    tile.onclick = () => showGenre(i);
    genreGrid.appendChild(tile);
  });
}

function shadeColor(color, percent) {
  const num = parseInt(color.replace("#",""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + percent));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + percent));
  const b = Math.max(0, Math.min(255, (num & 0x0000FF) + percent));
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function showGenre(i) {
  const g = genres[i];
  document.getElementById('genreTitle').textContent = g.name;
  document.getElementById('genreDescription').textContent = g.description;
  document.getElementById('genreArtists').textContent = g.artists;
  const detail = document.getElementById('genreDetail');
  detail.classList.remove('hidden');
  detail.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeGenre() {
  document.getElementById('genreDetail').classList.add('hidden');
}

// ============ ARTIST CAROUSEL ============
const artists = [
  {
    name: "The Beatles",
    genre: "Rock",
    bio: "Formed in Liverpool, England in 1960, The Beatles changed music forever. With songs like 'Hey Jude' and 'Let It Be', they became the best-selling band in history.",
    fact: "They sold over 600 million records worldwide!"
  },
  {
    name: "Beyoncé",
    genre: "Pop / R&B",
    bio: "Beyoncé started in the group Destiny's Child before becoming a global solo superstar. She's known for powerful vocals, fierce performances, and groundbreaking visuals.",
    fact: "She has won more Grammy Awards than any artist in history."
  },
  {
    name: "Mozart",
    genre: "Classical",
    bio: "Wolfgang Amadeus Mozart was a child prodigy who composed his first piece at age 5. He created over 600 works of classical music before dying at just 35.",
    fact: "Mozart could write entire symphonies from memory after hearing them once."
  },
  {
    name: "Kendrick Lamar",
    genre: "Hip-Hop",
    bio: "Kendrick Lamar from Compton, California uses hip-hop to tell powerful stories about identity, race, and society. He's one of the most respected lyricists of all time.",
    fact: "He won a Pulitzer Prize for Music in 2018 — the first non-classical artist ever."
  },
  {
    name: "Taylor Swift",
    genre: "Pop / Country",
    bio: "Taylor Swift started as a country artist at 16 and grew into a global pop icon. She's known for personal lyrics and re-recording her own albums to own her music.",
    fact: "Her Eras Tour became the highest-grossing concert tour ever."
  },
  {
    name: "Louis Armstrong",
    genre: "Jazz",
    bio: "Known as 'Satchmo', Louis Armstrong was a trumpet master and singer whose joyful style helped shape jazz. His version of 'What a Wonderful World' is timeless.",
    fact: "He recorded music for over 50 years and influenced nearly every jazz musician after him."
  }
];

let currentArtist = 0;
const artistCard = document.getElementById('artistCard');

function renderArtist() {
  if (!artistCard) return;
  const a = artists[currentArtist];
  artistCard.innerHTML = `
    <h3>${a.name}</h3>
    <span class="artist-genre">${a.genre}</span>
    <p>${a.bio}</p>
    <p class="fact">${a.fact}</p>
  `;
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentArtist);
  });
}

function nextArtist() {
  currentArtist = (currentArtist + 1) % artists.length;
  renderArtist();
}

function prevArtist() {
  currentArtist = (currentArtist - 1 + artists.length) % artists.length;
  renderArtist();
}

const dotsContainer = document.getElementById('carouselDots');
if (dotsContainer) {
  artists.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.onclick = () => { currentArtist = i; renderArtist(); };
    dotsContainer.appendChild(dot);
  });
  renderArtist();
  setInterval(nextArtist, 7000);
}

// ============ MINI PIANO ============
const noteFrequencies = {
  C: 261.63, D: 293.66, E: 329.63, F: 349.23,
  G: 392.00, A: 440.00, B: 493.88
};

let audioCtx;

function playNote(freq) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.8);
}

document.querySelectorAll('.key').forEach(key => {
  key.addEventListener('click', () => {
    const note = key.dataset.note;
    playNote(noteFrequencies[note]);
    key.classList.add('active');
    setTimeout(() => key.classList.remove('active'), 200);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const key = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);
  if (key) {
    playNote(noteFrequencies[key.dataset.note]);
    key.classList.add('active');
  }
});

document.addEventListener('keyup', (e) => {
  const key = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);
  if (key) key.classList.remove('active');
});

// ============ FLOATING BUBBLES ============
const BUBBLE_TINTS = ['tint-pink', 'tint-yellow', 'tint-aqua', 'tint-mint', 'tint-purple', 'tint-coral', ''];

function spawnBubble(layer) {
  const b = document.createElement('div');
  const tint = BUBBLE_TINTS[Math.floor(Math.random() * BUBBLE_TINTS.length)];
  b.className = 'bubble' + (tint ? ' ' + tint : '');
  const size = 35 + Math.random() * 95;
  b.style.width = size + 'px';
  b.style.height = size + 'px';
  b.style.left = Math.random() * 100 + '%';
  const duration = 14 + Math.random() * 12;
  b.style.animationDuration = duration + 's';
  b.style.animationDelay = -Math.random() * duration + 's';
  layer.appendChild(b);

  // Every bubble pops somewhere between 30% and 95% of its drift —
  // so it always rises away from the bottom before bursting, but can
  // pop anywhere up to just below the top of the viewport.
  const popAt = (duration * (0.3 + Math.random() * 0.65)) * 1000;
  setTimeout(() => {
    if (!b.isConnected) return;
    // Freeze the bubble at its current rising position so the pop animation
    // plays in place rather than snapping back to its float start point.
    const rect = b.getBoundingClientRect();
    const parentRect = layer.getBoundingClientRect();
    b.style.left = (rect.left - parentRect.left) + 'px';
    b.style.top = (rect.top - parentRect.top) + 'px';
    b.style.bottom = 'auto';
    b.style.animation = 'none';
    void b.offsetWidth;
    b.classList.add('popping');
    setTimeout(() => { if (b.parentNode) b.parentNode.removeChild(b); spawnBubble(layer); }, 500);
  }, popAt);
}

document.querySelectorAll('.section-rainbow, .hero').forEach((section) => {
  const layer = document.createElement('div');
  layer.className = 'bubble-layer';
  section.insertBefore(layer, section.firstChild);
  const count = 10;
  for (let i = 0; i < count; i++) spawnBubble(layer);
});

// ============ BACK-TO-GENRE (on artist pages) ============
// If the viewer arrived at this artist page from a genre page, the URL has
// ?from=<slug>. Rewrite the "Back to Artists" link to point back to that
// specific genre instead.
(function () {
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from');
  if (!from) return;

  const genreNames = {
    'pop': 'Pop',
    'rock': 'Rock',
    'hip-hop': 'Hip-Hop',
    'jazz': 'Jazz',
    'classical': 'Classical',
    'electronic': 'Electronic',
    'country': 'Country',
    'rnb': 'R&B'
  };

  const name = genreNames[from];
  if (!name) return;

  const backLink = document.querySelector('.back-link');
  if (!backLink) return;

  backLink.setAttribute('href', from + '.html');
  backLink.innerHTML = '← Back to ' + name;
})();
