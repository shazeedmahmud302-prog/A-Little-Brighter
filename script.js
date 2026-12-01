(() => {
  const screens = [...document.querySelectorAll('.screen')];
  const passcode = [];
  const dots = [...document.querySelectorAll('#dots i')];
  const error = document.getElementById('error');
  const unlockOverlay = document.getElementById('unlockOverlay');
  let discovered = new Set();
  let popupTimer;

  function showScreen(id) {
    screens.forEach(screen => {
      const active = screen.id === id;
      screen.hidden = !active;
      screen.classList.toggle('active', active);
    });
    document.getElementById('petals').classList.toggle('garden-quiet', id === 'garden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateDots() {
    dots.forEach((dot, i) => dot.classList.toggle('filled', i < passcode.length));
  }

  function unlock() {
    startMusicAfterUnlock();
    unlockOverlay.classList.add('show');
    passcode.length = 0;
    updateDots();
    window.setTimeout(() => {
      unlockOverlay.classList.remove('show');
      showScreen('welcome');
    }, 1350);
  }

  function checkCode() {
    const entered = passcode.join('');
    if (entered.length !== 8) {
      error.textContent = 'Enter all eight numbers first, mahal ko. ♡';
      return;
    }
    if (entered === '03202026') {
      unlock();
    } else {
      error.textContent = 'Ehh, try again, sleepyhead. (≖_≖ )';
      passcode.length = 0;
      updateDots();
    }
  }

  function pressKey(value) {
    if (value === 'erase') {
      passcode.pop();
      error.textContent = '';
      updateDots();
      return;
    }
    if (passcode.length >= 8) return;
    passcode.push(value);
    error.textContent = '';
    updateDots();
  }

  document.getElementById('keypad').addEventListener('click', event => {
    const key = event.target.closest('button');
    if (!key) return;
    if (key.dataset.key) pressKey(key.dataset.key);
    if (key.dataset.action === 'erase') pressKey('erase');
    if (key.dataset.action === 'unlock') checkCode();
  });
  document.addEventListener('keydown', event => {
    if (document.getElementById('entrance').classList.contains('active')) {
      if (/^\d$/.test(event.key)) pressKey(event.key);
      if (event.key === 'Backspace') pressKey('erase');
      if (event.key === 'Enter') checkCode();
    }
    if (event.key === 'Escape') closePhoto();
  });

  document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => showScreen(button.dataset.go)));

  const flowersToFind = [
    { kind: 'daisy', message: 'You are loved, even on the days you don\'t feel like yourself.' },
    { kind: 'lily', message: 'Even on your quietest days, you\'re still someone wonderful.' },
    { kind: 'rose', message: 'Your feelings matter. Every single one of them!' },
    { kind: 'daisy', message: 'You make ordinary moments special for me.' },
    { kind: 'lily', message: 'Never let someone else\'s careless words make you question your worth.' },
    { kind: 'rose', message: 'You deserve the same gentleness you give everyone else.' },
    { kind: 'daisy', message: 'Your laugh is one of my favourite sounds. I love your voice, your smile, your cute expression.' },
    { kind: 'lily', message: 'I hope you never lose the little things that make you you.' },
    { kind: 'rose', message: 'As yk, the garden would never end if I had to describe you from every pov I love about you ♡' },
    { kind: 'daisy', message: 'No matter how cloudy the day gets, I hope you remember that brighter days are still ahead!!' },
    { kind: 'lily', message: 'Your worth doesn\'t shrink on the hard days.' },
    { kind: 'rose', message: 'I believe in you, even when it is hard to believe in yourself.' },
    { kind: 'daisy', message: 'You deserve to feel cared for, too.' },
    { kind: 'lily', message: 'Somewhere in this world, someone is always cheering for you. I\'m one of them.' },
    { kind: 'rose', message: 'I hope life gives you more reasons to smile than to worry.', easterEgg: true }
  ];
  const flowerSvg = (kind, index) => {
    const palettes = {
      daisy:['#fffef9','#f8edd4','#e8b54a'], rose:['#fff0eb','#e99baa','#bd5e79'], tulip:['#fff1eb','#ef9eae','#c66b80'], lily:['#fffaf0','#f3c8d2','#ca8795'], lavender:['#e8d8fa','#aa83cb','#70578f'],
      peony:['#fff0f1','#f1a8b8','#cf718c'], cosmos:['#fff7fc','#e7a6ca','#bd719d'], anemone:['#fff5ed','#e8a5a5','#b95062'], ranunculus:['#fff0d7','#f4ba70','#d88953'], poppy:['#fff0dc','#ef765f','#bd4b43'],
      camellia:['#fff0ed','#ee9b9d','#ca6677'], hibiscus:['#fff0e7','#ef9a9e','#c85c72'], 'cherry-blossom':['#fff8fb','#f6bfd0','#d88ba4'], marigold:['#fff1c9','#efb34d','#ce7a2d'], 'forget-me-not':['#f4f5ff','#9ba9e8','#6671b8'],
      carnation:['#fff1f2','#e99bb0','#bd5b79'], pansy:['#fff1d8','#a893d4','#67569b'], gardenia:['#fffef5','#efe6ce','#c7af87'], zinnia:['#fff1df','#ef956d','#c65a52'], sweetpea:['#fff0f6','#dda0c2','#a96390']
    };
    const colors = palettes[kind] || palettes.daisy;
    const defs = '<defs><radialGradient id="petal-' + index + '" cx="32%" cy="23%"><stop stop-color="' + colors[0] + '"/><stop offset=".66" stop-color="' + colors[1] + '"/><stop offset="1" stop-color="' + colors[2] + '"/></radialGradient><radialGradient id="center-' + index + '"><stop stop-color="#fff5c8"/><stop offset="1" stop-color="#dc9d39"/></radialGradient></defs>';
    const radial = (count, path, stroke='#fffaf2', width=1) => '<g fill="url(#petal-' + index + ')" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linejoin="round">' + Array.from({length:count},(_,i)=>'<path d="' + path + '" transform="rotate(' + (i*360/count) + ' 60 60)"/>').join('') + '</g>';
    let petals = '', center = '<circle cx="60" cy="60" r="9" fill="url(#center-' + index + ')" stroke="#d7a54e" stroke-width="1"/>';
    switch(kind) {
      case 'daisy': petals=radial(15,'M60 58 C53 46 52 26 60 13 C68 26 67 46 60 58Z'); center='<circle cx="60" cy="60" r="12" fill="url(#center-' + index + ')" stroke="#d5a148" stroke-width="1.4"/><g fill="#a9793c" opacity=".5"><circle cx="55" cy="57" r="1.2"/><circle cx="63" cy="55" r="1.1"/><circle cx="65" cy="62" r="1.2"/><circle cx="57" cy="66" r="1"/></g>'; break;
      case 'rose': petals=radial(8,'M60 69 C43 65 34 50 39 37 C44 23 58 25 61 39 C68 25 82 29 83 43 C84 56 72 66 60 69Z','#ce8391',1.1)+radial(5,'M60 65 C48 60 46 49 53 41 C58 35 64 39 62 46 C69 38 77 43 74 51 C72 58 66 63 60 65Z','#d38b96',.9)+'<path d="M58 62c-7-8-1-15 5-12 3 2 2 5 1 7 6-6 12-1 8 5-3 4-9 4-14 0Z" fill="#ffe3dc" stroke="#c97888" stroke-width="1.2"/>'; center=''; break;
      case 'tulip': petals='<path d="M60 75 C41 68 35 50 41 32 L53 40 59 17 66 39 79 31 C86 49 78 68 60 75Z" fill="url(#petal-' + index + ')" stroke="#c8798c" stroke-width="1.5"/><path d="M60 71 C48 61 47 47 54 31 L60 20 67 32 C75 48 70 63 60 71Z" fill="#f8c8cf" stroke="#cc7d8b" stroke-width="1.2"/>'; center=''; break;
      case 'lily': petals=radial(6,'M60 69 C48 58 38 38 47 15 C54 25 59 37 60 49 C62 36 69 24 76 15 C84 39 72 60 60 69Z','#dba4ae',1.1)+'<g fill="none" stroke="#c18190" stroke-width="1.2"><path d="M60 66q-2-22-11-40m11 40q2-22 11-40m-11 40V28"/></g><g fill="#d8a848"><circle cx="49" cy="34" r="2"/><circle cx="60" cy="29" r="2.2"/><circle cx="71" cy="34" r="2"/></g>'; center=''; break;
      case 'lavender': petals='<path d="M60 108Q58 68 60 30M59 77Q48 66 45 54M60 67Q72 57 74 44" fill="none" stroke="#668650" stroke-width="3" stroke-linecap="round"/>'+Array.from({length:18},(_,i)=>{const x=60+(i%2?1:-1)*([7,12,8,14,7,12,8,14,5][Math.floor(i/2)]||8),y=29+Math.floor(i/2)*7;return '<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="8" transform="rotate('+(i%2?35:-35)+' '+x+' '+y+')" fill="url(#petal-'+index+')" stroke="#f4eafe" stroke-width=".8"/>';}).join(''); center=''; break;
      case 'peony': petals=radial(10,'M60 67 C44 66 35 56 39 43 C42 32 53 34 60 43 C67 32 79 34 82 44 C86 57 75 66 60 67Z','#d990a5',1)+radial(7,'M60 62 C49 61 45 53 49 45 C53 39 59 44 60 49 C64 40 73 43 73 51 C73 57 67 62 60 62Z','#dfa0ad',.8); center=''; break;
      case 'cosmos': petals=radial(8,'M60 57 C54 46 53 29 60 17 C67 29 66 46 60 57Z','#f8eef5',1); center='<circle cx="60" cy="60" r="8" fill="#d783a7" stroke="#a85e83" stroke-width="1.2"/>'; break;
      case 'anemone': petals=radial(7,'M60 62 C49 53 44 41 49 31 C53 23 61 29 60 39 C66 28 74 29 76 38 C78 49 69 58 60 62Z','#fff8f0',1); center='<circle cx="60" cy="60" r="13" fill="#55445c"/><circle cx="60" cy="60" r="7" fill="#d5a24b"/>'; break;
      case 'ranunculus': petals=radial(12,'M60 64 C51 58 48 48 53 41 C57 36 62 41 61 47 C68 39 74 45 71 52 C69 58 65 62 60 64Z','#e8ae79',.9)+radial(8,'M60 61 C54 57 53 51 57 46 C62 49 66 54 60 61Z','#f2c28d',.7); center=''; break;
      case 'poppy': petals=radial(4,'M60 65 C43 64 32 52 36 39 C39 28 50 32 60 42 C70 31 82 29 85 40 C89 53 75 64 60 65Z','#d76b5e',1.2); center='<circle cx="60" cy="60" r="8" fill="#3f4650"/><circle cx="60" cy="60" r="3" fill="#e3bd62"/>'; break;
      case 'camellia': petals=radial(9,'M60 65 C48 62 41 53 45 43 C49 33 58 39 61 47 C66 36 76 39 78 48 C80 58 69 64 60 65Z','#d88791',1)+radial(6,'M60 61 C51 57 50 49 55 44 C60 39 66 45 64 51 C71 46 75 52 70 57 C67 60 63 61 60 61Z','#e5a0a4',.8); center=''; break;
      case 'hibiscus': petals=radial(5,'M60 65 C48 59 39 49 43 37 C46 26 56 31 60 42 C64 29 75 27 79 38 C83 50 71 61 60 65Z','#d77a89',1.1)+'<path d="M60 61Q70 47 80 36" fill="none" stroke="#d7a04b" stroke-width="2"/><g fill="#d7a04b"><circle cx="79" cy="35" r="2.4"/><circle cx="83" cy="32" r="1.8"/><circle cx="84" cy="38" r="1.8"/></g>'; center=''; break;
      case 'cherry-blossom': petals=radial(5,'M60 61 C50 54 47 44 52 36 C56 29 60 35 60 40 C61 32 68 30 71 38 C75 47 68 56 60 61Z','#e8adbf',1.1); center='<circle cx="60" cy="60" r="4" fill="#d99b44"/>'; break;
      case 'marigold': petals=radial(16,'M60 62 C54 53 54 38 60 27 C66 38 66 53 60 62Z','#e8a53c',1)+radial(11,'M60 61 C54 54 56 44 60 38 C65 46 65 55 60 61Z','#f4c361',.8); center=''; break;
      case 'forget-me-not': petals=radial(5,'M60 59 C51 54 49 45 54 39 C58 35 61 40 60 46 C65 39 71 42 70 48 C69 54 65 58 60 59Z','#c4c9f0',1); center='<circle cx="60" cy="60" r="5" fill="#f4cf70" stroke="#fff1c4" stroke-width="1"/>'; break;
      case 'carnation': petals=radial(12,'M60 64 L56 57 51 62 52 54 46 56 50 50 44 47 51 45 48 38 55 42 59 35 62 43 69 38 68 46 76 47 69 52 74 57 66 57 64 64Z','#d98da3',1); center='<circle cx="60" cy="54" r="5" fill="#f4c6cb"/>'; break;
      case 'pansy': petals='<g fill="url(#petal-' + index + ')" stroke="#8470ad" stroke-width="1.2"><path d="M60 62C42 58 39 42 48 34c6-5 11 0 12 9 3-10 11-14 17-7 8 10 1 25-17 26Z"/><path d="M59 60C45 66 45 80 54 83c5 2 7-3 7-9 3 8 10 9 13 4 4-8-3-16-15-18Z"/></g><path d="M58 59q-9-13-15-12m17 12q11-12 17-10m-16 9q-3 9-1 17" fill="none" stroke="#55457f" stroke-width="2"/>'; center=''; break;
      case 'gardenia': petals=radial(8,'M60 66 C46 61 43 48 51 39 C56 34 61 42 60 49 C65 37 76 40 76 49 C76 59 67 64 60 66Z','#e8e0cd',1)+radial(5,'M60 62 C52 58 53 50 59 46 C65 49 66 56 60 62Z','#e4dac1',.8); center=''; break;
      case 'zinnia': petals=radial(13,'M60 60 C55 49 56 31 60 17 C65 31 65 48 60 60Z','#e99170',1)+radial(9,'M60 60 C55 51 57 39 60 33 C64 43 64 52 60 60Z','#efad7e',.8); center='<circle cx="60" cy="60" r="7" fill="#9b7651"/><circle cx="60" cy="60" r="3" fill="#eac56b"/>'; break;
      case 'sweetpea': petals='<g fill="url(#petal-' + index + ')" stroke="#bd7e9f" stroke-width="1.1"><path d="M60 65C45 62 38 51 43 42c4-8 12-4 17 4 2-14 14-17 19-9 6 10-4 23-19 28Z"/><path d="M59 61C45 56 44 43 51 39c5-3 8 2 9 8 4-11 13-11 16-4 4 8-5 16-17 18Z"/></g>'; center=''; break;
    }
    return '<svg class="garden-bloom-svg bloom-' + kind + '" viewBox="0 0 120 120" aria-hidden="true">' + defs + petals + center + '</svg>';
  };  const stemSvg = index => '<svg class="garden-stem-svg" viewBox="0 0 64 300" preserveAspectRatio="none" aria-hidden="true"><path d="M32 58 C' + (index%2 ? 38 : 26) + ' 124 ' + (index%2 ? 25 : 39) + ' 204 32 300" fill="none" stroke="#547d50" stroke-width="4.5" stroke-linecap="round"/><g fill="#84a75f" stroke="#52794e" stroke-width="1.25"><ellipse cx="19" cy="184" rx="13" ry="6.5" transform="rotate(-31 19 184)"/><ellipse cx="45" cy="238" rx="13" ry="6.5" transform="rotate(31 45 238)"/></g></svg>';
  const flowers = document.getElementById('flowers');
  const varieties = ['daisy','rose','tulip','lily','lavender','peony','cosmos','anemone','ranunculus','poppy','camellia','hibiscus','cherry-blossom','marigold','forget-me-not','carnation','pansy','gardenia','zinnia','sweetpea'];
  flowersToFind.forEach((item, index) => {
    item.kind = varieties[index % varieties.length];
    const flower = document.createElement('button');
    flower.className = 'interactive-bloom bloom-' + (index + 1) + ' variety-' + item.kind;
    flower.style.setProperty('--bloom-index', index);
    flower.style.setProperty('--bloom-delay', (-index * 0.29) + 's');
    flower.type = 'button';
    flower.setAttribute('aria-label', 'Discover a little reminder');
    flower.setAttribute('aria-pressed', 'false');
    flower.innerHTML = '<span class="bloom-stem">' + stemSvg(index) + '</span><span class="bloom-head">' + flowerSvg(item.kind, index) + '</span>';
    flower.addEventListener('click', () => {
      flower.classList.add('is-opening', 'is-discovered');
      window.setTimeout(() => flower.classList.remove('is-opening'), 900);
      const flowerRect = flower.getBoundingClientRect();
      const bloomRect = flower.querySelector('.bloom-head').getBoundingClientRect();
      const gardenRect = document.querySelector('.storybook-stage').getBoundingClientRect();
      const popup = document.getElementById('flowerMessage');
      popup.querySelector('#messageText').textContent = item.message;
      popup.querySelector('.note-flower').textContent = '✿';
      const flowerX = flowerRect.left + flowerRect.width / 2 - gardenRect.left;
      const noteWidth = Math.min(250, gardenRect.width - 24);
      const noteEdge = noteWidth / 2 + 12;
      const noteX = Math.max(noteEdge, Math.min(gardenRect.width - noteEdge, flowerX));
      popup.style.left = `${noteX}px`;
      popup.style.setProperty('--arrow-x', `${flowerX - noteX}px`);
      popup.classList.remove('monkey-note');
      const flowerNoteBottom = Math.max(150, Math.min(bloomRect.top - gardenRect.top - 18, gardenRect.height * .52));
      popup.style.top = `${flowerNoteBottom}px`;
      popup.classList.remove('show-note');
      void popup.offsetWidth;
      popup.classList.add('show-note');
      clearTimeout(popupTimer);
      popupTimer = window.setTimeout(() => popup.classList.remove('show-note'), 8000);
      discovered.add(index);
      flower.setAttribute('aria-pressed', 'true');
      if (item.easterEgg) popup.querySelector('#messageText').textContent = item.message;
      document.getElementById('progressText').textContent = `${discovered.size} of ${flowersToFind.length} blooms found`;
      document.getElementById('progressBar').style.width = `${discovered.size / flowersToFind.length * 100}%`;
      if (discovered.size === flowersToFind.length) document.getElementById('continueWrap').hidden = false;
      sparkle(flower.getBoundingClientRect());
    });
    flowers.appendChild(flower);
  });

  const monkeyPair = document.getElementById('monkeyPair');
  monkeyPair.addEventListener('click', () => {
    const stage = document.querySelector('.storybook-stage');
    const stageRect = stage.getBoundingClientRect();
    const monkeyRect = monkeyPair.getBoundingClientRect();
    const popup = document.getElementById('flowerMessage');
    const noteWidth = Math.min(250, stageRect.width - 24);
    const noteX = Math.max(noteWidth / 2 + 12, Math.min(stageRect.width - noteWidth / 2 - 12, monkeyRect.left + monkeyRect.width / 2 - stageRect.left));
    popup.querySelector('.note-flower').textContent = '♡';
    popup.querySelector('#messageText').textContent = "It could be us together if we weren't human HAHAHA. Well, still that doesn't change the fact that you are my fav monkey mweheheh";
    popup.style.left = `${noteX}px`;
    popup.style.setProperty('--arrow-x', `${monkeyRect.left + monkeyRect.width / 2 - stageRect.left - noteX}px`);
    popup.classList.add('monkey-note');
    popup.style.top = `${Math.max(150, monkeyRect.top - stageRect.top - 22)}px`;
    popup.classList.remove('show-note');
    void popup.offsetWidth;
    popup.classList.add('show-note');
    clearTimeout(popupTimer);
    popupTimer = window.setTimeout(() => popup.classList.remove('show-note'), 8000);
    sparkle(monkeyRect);
  });

  function sparkle(rect) {
    const tokens = ['♡', '✿', '✧', '♡', '❀', '♡', '✧'];
    for (let i = 0; i < tokens.length; i++) {
      const spark = document.createElement('span');
      spark.className = 'story-particle';
      spark.textContent = tokens[i];
      spark.style.left = `${rect.left + rect.width / 2 + (Math.random() - .5) * 65}px`;
      spark.style.top = `${rect.top + 25 + (Math.random() - .5) * 45}px`;
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1000);
    }
  }

  // Add permanent local images here for a deployed build. Keep originals unchanged.
  const PHOTO_ASSETS = [
    { src: 'assets/photos/photo_1_2026-11-02_01-30-44.jpg' }
  ];
  const photoGarden = document.getElementById('photoGarden');
  const photoModal = document.getElementById('photoModal');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  function addPhotoCard(url, index) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-card';
      card.style.setProperty('--rot', `${(index % 2 ? 1 : -1) * (3 + index % 5)}deg`);
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'A personal photo memory';
      const caption = document.createElement('span');
      caption.textContent = ['Always smile, twin!!!', 'a little moment', 'always you'][index % 3];
      card.append(img, caption);
      card.addEventListener('click', () => openPhoto(url, caption.textContent));
      photoGarden.appendChild(card);
  }
  PHOTO_ASSETS.forEach((photo, index) => addPhotoCard(photo.src, index));

  function openPhoto(url, caption) {
    modalImage.src = url;
    modalCaption.textContent = caption;
    photoModal.hidden = false;
    document.getElementById('modalClose').focus();
  }
  function closePhoto() {
    if (!photoModal.hidden) {
      photoModal.hidden = true;
      modalImage.removeAttribute('src');
    }
  }
  document.getElementById('modalClose').addEventListener('click', closePhoto);
  photoModal.addEventListener('click', event => { if (event.target === photoModal) closePhoto(); });

  const music = document.getElementById('music');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  function setMusicState(isPlaying) {
    musicLabel.textContent = isPlaying ? 'music on' : 'music off';
    musicToggle.setAttribute('aria-label', isPlaying ? 'Turn music off' : 'Turn music on');
  }
  async function startMusicAfterUnlock() {
    try { await music.play(); setMusicState(true); }
    catch { setMusicState(false); }
  }
  musicToggle.addEventListener('click', async () => {
    if (music.paused) {
      try { await music.play(); setMusicState(true); }
      catch { setMusicState(false); }
    } else {
      music.pause();
      setMusicState(false);
    }
  });
  music.addEventListener('play', () => setMusicState(true));
  music.addEventListener('pause', () => setMusicState(false));

  document.getElementById('restart').addEventListener('click', () => {
    discovered.clear();
    document.querySelectorAll('.interactive-bloom').forEach(flower => { flower.classList.remove('is-discovered', 'is-opening'); flower.setAttribute('aria-pressed', 'false'); });
    document.getElementById('progressText').textContent = `0 of ${flowersToFind.length} blooms found`;
    document.getElementById('progressBar').style.width = '0%';
    document.getElementById('continueWrap').hidden = true;
    document.getElementById('messageText').textContent = 'Tap a bloom to find a little note.';
    showScreen('garden');
  });

  const petals = document.getElementById('petals');
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = i % 2 === 0 ? '✿' : '❀';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${14 + Math.random() * 18}s`;
    petal.style.animationDelay = `${-Math.random() * 24}s`;
    petal.style.fontSize = `${8 + Math.random() * 8}px`;
    petals.appendChild(petal);
  }
  for (let i = 0; i < 12; i++) {
    const glow = document.createElement('span');
    glow.className = 'firefly';
    glow.style.left = `${6 + Math.random() * 88}%`;
    glow.style.top = `${12 + Math.random() * 78}%`;
    glow.style.animationDelay = `${-Math.random() * 7}s`;
    glow.style.animationDuration = `${4 + Math.random() * 5}s`;
    petals.appendChild(glow);
  }

})();


