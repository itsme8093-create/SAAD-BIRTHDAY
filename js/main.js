(() => {
  const cfg = window.CARD_CONFIG || {};
  const pages = [...document.querySelectorAll('.page')];
  const cover = pages[0];
  const controls = document.getElementById('cardControls');
  const dots = document.getElementById('pageTrack');
  const previous = document.getElementById('prevPage');
  const next = document.getElementById('nextPage');
  const readout = document.getElementById('pageNumber');
  const toast = document.getElementById('toast');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let opened = false, current = 0, moving = false, audioStarted = false;
  let toastTimer;

  const name = cfg.friendName || 'YOUR FRIEND';
  document.querySelectorAll('[data-name]').forEach(el => el.textContent = name.toUpperCase());
  document.title = `Level ${cfg.age || 19} — A Birthday Card for ${name}`;
  const wishes = [...document.querySelectorAll('.wish-list p')];
  if (Array.isArray(cfg.wishes)) cfg.wishes.slice(0, wishes.length).forEach((wish, i) => { if (wishes[i]) wishes[i].textContent = wish; });
  const photo = document.querySelector('.photo-mat img');
  if (cfg.photo) photo.src = cfg.photo;
  const audio = document.getElementById('birthdayAudio');
  if (cfg.audio) audio.src = cfg.audio;
  audio.volume = .42;
  const age = Number(cfg.age) || 19;
  document.querySelector('.cover-number').childNodes[0].textContent = age;
  document.querySelector('.cover-level b').textContent = age;
  document.querySelector('.nineteenth i').textContent = age;
  document.querySelector('.final-content>h2').innerHTML = `${age} YEARS OF<br>BEING <em>LEGENDARY.</em>`;
  document.querySelector('.file-stamp b').textContent = String(age).padStart(3, '0');
  document.querySelector('.stat b').innerHTML = `${age} <small>YEARS</small>`;
  document.querySelector('.cake-number').textContent = age;
  const candleRoot = document.getElementById('candles');
  // Nine elegant candles keep the cake legible; the number topper marks the age.
  for (let i = 0; i < 9; i++) {
    const candle = document.createElement('span'); candle.className = 'candle';
    candle.innerHTML = '<i class="flame"></i>'; candleRoot.appendChild(candle);
  }
  const finalMessage = document.querySelector('.friendship-line');
  if (cfg.finalMessage && finalMessage) finalMessage.textContent = cfg.finalMessage;

  // Ambient pinpoints are created once, then left to CSS for efficient motion.
  const starfield = document.getElementById('stars');
  for (let i = 0; i < 34; i++) {
    const star = document.createElement('i'); star.className = 'star';
    star.style.left = `${(i * 67 + 11) % 100}%`; star.style.top = `${(i * 41 + 7) % 100}%`;
    star.style.setProperty('--t', `${2.1 + (i % 7) * .42}s`); starfield.appendChild(star);
  }

  pages.forEach((page, i) => {
    const dot = document.createElement('button'); dot.className = 'page-dot';
    dot.setAttribute('aria-label', `Go to page ${i + 1}`); dot.type = 'button';
    dot.addEventListener('click', () => { if (opened) goTo(i); }); dots.appendChild(dot);
  });
  const pageDots = [...dots.children];
  function updateControls() {
    readout.textContent = String(current + 1).padStart(2, '0');
    pageDots.forEach((dot, i) => { dot.classList.toggle('current', i === current); dot.setAttribute('aria-current', i === current ? 'page' : 'false'); });
    previous.disabled = current === 0; next.disabled = current === pages.length - 1;
  }
  function showToast(message) {
    toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function setMusicStatus(text) { document.getElementById('musicStatus').textContent = text; }
  document.getElementById('musicPlay').addEventListener('click', () => {
    if (audio.paused) startAudio(); else audio.pause();
  });
  document.getElementById('musicMute').addEventListener('click', e => {
    audio.muted = !audio.muted;
    e.currentTarget.textContent = audio.muted ? '♫̸' : '♫';
    e.currentTarget.setAttribute('aria-label', audio.muted ? 'Unmute music' : 'Mute music');
    if (audioStarted) setMusicStatus(audio.muted ? 'Muted' : 'Playing · sound on');
  });
  audio.addEventListener('playing', () => {
    audioStarted = true;
    const button = document.getElementById('musicPlay'); button.textContent = 'Ⅱ'; button.setAttribute('aria-label', 'Pause music');
    setMusicStatus('Playing from your saved song');
  });
  audio.addEventListener('pause', () => {
    if (!audio.ended) { const button = document.getElementById('musicPlay'); button.textContent = '▶'; button.setAttribute('aria-label', 'Play music'); setMusicStatus('Paused'); }
  });
  audio.addEventListener('error', () => setMusicStatus('Could not play the audio file · check assets'));
  function startAudio() {
    if (!audio.src) { setMusicStatus('Add a song file in assets to play music'); return; }
    setMusicStatus('Starting your song…');
    const result = audio.play();
    if (result && result.catch) result.catch(() => setMusicStatus('Could not play this file · check its audio format'));
  }

  function celebrate() {
    if (reduceMotion || !window.confetti) return;
    const end = Date.now() + 1000;
    (function frame() {
      window.confetti({ particleCount: 3, angle: 60, spread: 60, origin: { x: .08, y: .57 }, colors: ['#2678ff', '#00d9ff', '#eaf5ff', '#8665ff'] });
      window.confetti({ particleCount: 3, angle: 120, spread: 60, origin: { x: .92, y: .57 }, colors: ['#2678ff', '#00d9ff', '#eaf5ff', '#8665ff'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }
  const birthdayRevealItems = [
    '.reveal-content > .eyebrow', '.happy-word', '.nineteenth', '.birthday-word',
    '.to-name', '.reveal-message', '.signal-line'
  ];
  function prepareBirthdayReveal() {
    if (window.gsap && !reduceMotion) gsap.set(birthdayRevealItems.join(','), { autoAlpha: 0, y: 12 });
    else document.querySelectorAll(birthdayRevealItems.join(',')).forEach(el => { el.style.opacity = '1'; el.style.visibility = 'visible'; el.style.transform = 'none'; });
  }
  function animateBirthday() {
    if (window.gsap && !reduceMotion) {
      const tl = gsap.timeline({ onComplete: celebrate });
      tl.to('.reveal-content > .eyebrow', { y: 0, autoAlpha: 1, duration: .4, ease: 'power2.out' })
        .to('.happy-word', { y: 0, autoAlpha: 1, duration: .45, ease: 'power3.out' })
        .to('.nineteenth', { y: 0, scale: 1, autoAlpha: 1, duration: .7, ease: 'back.out(1.5)' })
        .to('.birthday-word', { y: 0, autoAlpha: 1, duration: .45, ease: 'power3.out' })
        .to('.to-name', { y: 0, autoAlpha: 1, duration: .35, ease: 'power2.out' })
        .to('.reveal-message', { y: 0, autoAlpha: 1, duration: .45, ease: 'power2.out' })
        .to('.signal-line', { y: 0, autoAlpha: 1, duration: .35, ease: 'power2.out' });
    } else {
      document.querySelectorAll(birthdayRevealItems.join(',')).forEach(el => { el.style.opacity = '1'; el.style.visibility = 'visible'; el.style.transform = 'none'; });
      celebrate();
    }
  }

  function goTo(target) {
    if (!opened || moving || target < 0 || target >= pages.length || target === current) return;
    moving = true;
    const outgoing = pages[current], incoming = pages[target];
    const forward = target > current;
    if (target === 1) prepareBirthdayReveal();
    incoming.hidden = false; incoming.style.zIndex = '2'; outgoing.style.zIndex = '1';
    current = target;
    updateControls();
    const finish = () => { outgoing.hidden = true; outgoing.style.transform = ''; incoming.style.transform = ''; incoming.style.zIndex = ''; outgoing.style.zIndex = ''; moving = false; if (target === 1) animateBirthday(); };
    if (window.gsap && !reduceMotion) {
      gsap.set(incoming, { rotationY: forward ? 13 : -13, x: forward ? 32 : -32, opacity: 0, transformOrigin: forward ? 'left center' : 'right center' });
      gsap.to(outgoing, { rotationY: forward ? -9 : 9, x: forward ? -20 : 20, opacity: .35, duration: .42, ease: 'power2.in', transformOrigin: forward ? 'left center' : 'right center' });
      gsap.to(incoming, { rotationY: 0, x: 0, opacity: 1, duration: .62, ease: 'power3.out', onComplete: finish });
    } else { finish(); }
  }
  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));

  document.getElementById('openCard').addEventListener('click', () => {
    if (moving || current !== 0) return;
    opened = true; moving = true; current = 1; controls.hidden = false; document.getElementById('musicControl').hidden = false;
    prepareBirthdayReveal();
    pages[1].hidden = false; pages[1].style.zIndex = '1'; cover.style.zIndex = '2'; updateControls();
    // Start or resume local audio directly from this button gesture.
    if (audio.paused) startAudio();
    if (window.gsap && !reduceMotion) {
      gsap.to(cover, { rotationY: -152, duration: 1.2, ease: 'power3.inOut', transformOrigin: 'left center', onComplete: () => { cover.hidden = true; cover.style.transform = ''; cover.style.zIndex = ''; moving = false; } });
      gsap.fromTo(pages[1], { opacity: 0, scale: .985 }, { opacity: 1, scale: 1, duration: .75, delay: .54, ease: 'power2.out', onComplete: animateBirthday });
    } else { cover.hidden = true; moving = false; animateBirthday(); }
  });

  document.getElementById('makeWish').addEventListener('click', e => {
    e.currentTarget.disabled = true; e.currentTarget.hidden = true;
    document.getElementById('finalPrompt').textContent = 'WISH SENT. NEW YEAR INITIALIZED.';
    document.querySelectorAll('.candle').forEach((candle, i) => setTimeout(() => candle.classList.add('out'), i * 85));
    if (!reduceMotion && window.gsap) gsap.fromTo('.final-message', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .8, delay: .65, onStart: () => { document.getElementById('finalMessage').hidden = false; } });
    else document.getElementById('finalMessage').hidden = false;
    setTimeout(() => { if (window.confetti && !reduceMotion) window.confetti({ particleCount: 110, spread: 78, startVelocity: 38, origin: { y: .63 }, colors: ['#2678ff', '#00d9ff', '#f5f7ff', '#8665ff'] }); }, 850);
  });

  document.addEventListener('keydown', e => {
    if (!opened || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
  });
  let touchX = null, touchY = null;
  document.getElementById('cardPages').addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY; }, { passive: true });
  document.getElementById('cardPages').addEventListener('touchend', e => {
    if (!opened || touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) goTo(current + (dx < 0 ? 1 : -1));
    touchX = touchY = null;
  }, { passive: true });
  photo.addEventListener('error', () => showToast('The portrait could not load. Check assets/Photo.jpeg.'));
  updateControls();
})();
