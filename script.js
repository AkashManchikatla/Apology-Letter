(function(){
  const started = new Date(2025, 9, 14);
  const days = Math.max(1, Math.floor((new Date() - started) / 86400000));
  const daysEl = document.getElementById('daysTogether');
  daysEl.textContent = days + ' days of us ♡';

  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message){
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  document.getElementById('openLetter').addEventListener('click', function(){
    document.getElementById('letter').scrollIntoView({behavior:'smooth'});
    showToast('I hope these words reach your heart, Risha ♡');
  });
  document.getElementById('watermark').addEventListener('click', function(){
    showToast('I love you jaanu. I love you Risha. Always ♡');
  });
  document.getElementById('heartButton').addEventListener('click', function(){
    const message = document.getElementById('loveMessage');
    message.textContent = message.textContent === 'made with a full heart & kisses ♡' ? 'I love you jaanu · I love you Risha · mwah! 💋' : 'made with a full heart & kisses ♡';
    showToast('A kiss, a hug, and my whole heart for you 💗');
  });
  document.querySelectorAll('.memory-heart').forEach(heart => {
    heart.addEventListener('click', function(){
      showToast(this.dataset.memory);
      this.classList.add('bloomed');
      setTimeout(() => this.classList.remove('bloomed'), 900);
    });
  });
  // Shower & Pop Celebration Engine
  function triggerLoveShower(mode) {
    const isGrandFinale = mode === 'thousand-kisses';
    const totalParticles = isGrandFinale ? 95 : 42;
    const emojis = ['💋', '♡', '♥', '💗', '💖', '😘', '✨'];
    const loveNotes = [
      'Risha mwaahh 💋',
      'jaanuu i lovee youu ♡',
      'Risha ♥',
      'mmwahh meri jaan 💋',
      'i lovee youu Risha 💗'
    ];

    for (let i = 0; i < totalParticles; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'love-particle';

        // In 1,000-kisses mode, ~35% of particles are floating name/love banners
        const showBanner = isGrandFinale && i % 3 === 0;

        if (showBanner) {
          el.classList.add('is-banner');
          el.textContent = loveNotes[Math.floor(Math.random() * loveNotes.length)];
        } else {
          el.classList.add('is-emoji');
          el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
          el.style.setProperty('--size', (20 + Math.random() * 24) + 'px');
        }

        const startX = Math.random() * 94; // keep within viewport width
        const duration = (isGrandFinale ? 3.6 : 2.8) + Math.random() * 2.4;
        const driftMid = (Math.random() - 0.5) * 70 + 'px';
        const driftEnd = (Math.random() - 0.5) * 120 + 'px';
        const rotStart = (Math.random() - 0.5) * 30 + 'deg';
        const rotEnd = (Math.random() - 0.5) * 50 + 'deg';

        el.style.left = startX + 'vw';
        el.style.top = '-40px';
        el.style.setProperty('--dur', duration + 's');
        el.style.setProperty('--drift-mid', driftMid);
        el.style.setProperty('--drift-end', driftEnd);
        el.style.setProperty('--rot-start', rotStart);
        el.style.setProperty('--rot-end', rotEnd);

        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration * 1000 + 200);
      }, i * (isGrandFinale ? 45 : 55));
    }
  }

  // Apology Acceptance & 1,000 Kisses Penalty Logic
  const btnAccept = document.getElementById('btnAccept');
  const btnDecline = document.getElementById('btnDecline');
  const responseChoices = document.getElementById('responseChoices');
  const signatureBox = document.getElementById('signatureBox');
  const signatureInput = document.getElementById('rishaSignature');
  const signaturePreview = document.getElementById('signaturePreview');
  const sealSignature = document.getElementById('sealSignature');
  const responseResult = document.getElementById('responseResult');

  let kissesRemaining = 1000;

  function renderSealedState(name, dateStr) {
    responseChoices.classList.add('hidden');
    signatureBox.classList.add('hidden');
    responseResult.classList.remove('hidden');
    responseResult.innerHTML = `
      <span class="sealed-badge">Officially Forgiven & Sealed ♡</span>
      <h3>Signed by ${name}</h3>
      <p>Thank you for forgiving me, meri jaanu. I promise to protect your heart every single day. Mmwahh! 💋</p>
      <p style="font-size:13px; color:var(--muted); margin-bottom:0;">Sealed on ${dateStr}</p>
      <button type="button" class="reset-choice" id="resetDecision">Change answer</button>
    `;
    document.getElementById('resetDecision').addEventListener('click', resetApologyState);
  }

  function renderKissesPenalty() {
    responseChoices.classList.add('hidden');
    signatureBox.classList.add('hidden');
    responseResult.classList.remove('hidden');
    responseResult.innerHTML = `
      <span class="sealed-badge">Penalty Activated 😘</span>
      <h3>Apology Not Accepted Yet!</h3>
      <p>That means you officially owe Akash <strong>${kissesRemaining.toLocaleString()} kisses</strong> right now! Pay up or forgive me jaanu 😉♥</p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
        <button type="button" class="button button-primary kiss-counter-btn" id="payKissBtn">
          Give 50 kisses <span>💋</span>
        </button>
        <button type="button" class="button button-quiet" id="forgiveInsteadBtn">
          Okay fine, I forgive you ♡
        </button>
      </div>
    `;

    document.getElementById('payKissBtn').addEventListener('click', function () {
      kissesRemaining = Math.max(0, kissesRemaining - 50);
      if (kissesRemaining === 0) {
        triggerLoveShower('thousand-kisses');
        showToast('1,000 kisses received!! Risha mwaahh, jaanuu i lovee youu! 💋💗');
        responseResult.innerHTML = `
          <span class="sealed-badge">1,000 Kisses Paid in Full! 💋</span>
          <h3>Risha mwaahh, jaanuu i lovee youu! ♡</h3>
          <p>All 1,000 kisses collected! My whole heart is yours forever. Now sign your name so we can seal it properly, baby ♥</p>
          <button type="button" class="button button-primary" id="signAfterKisses">Sign my name now <span>♥</span></button>
        `;
        document.getElementById('signAfterKisses').addEventListener('click', function () {
          responseResult.classList.add('hidden');
          signatureBox.classList.remove('hidden');
          signatureInput.focus();
        });
      } else {
        // Small mini-pop of 5 kisses on every click
        for (let k = 0; k < 5; k++) {
          const mini = document.createElement('div');
          mini.className = 'love-particle is-emoji';
          mini.textContent = k % 2 === 0 ? '💋' : '♥';
          mini.style.left = (20 + Math.random() * 60) + 'vw';
          mini.style.top = '-20px';
          mini.style.setProperty('--dur', '2.2s');
          mini.style.setProperty('--size', '24px');
          document.body.appendChild(mini);
          setTimeout(() => mini.remove(), 2300);
        }
        showToast(`Mmwahh! ${kissesRemaining} kisses left to go 😘`);
        renderKissesPenalty();
      }
    });

    document.getElementById('forgiveInsteadBtn').addEventListener('click', function () {
      responseResult.classList.add('hidden');
      signatureBox.classList.remove('hidden');
      signatureInput.focus();
      showToast('Yay!! Sign your name below meri jaan ♡');
    });
  }

  function resetApologyState() {
    localStorage.removeItem('risha_apology_signed');
    kissesRemaining = 1000;
    responseResult.classList.add('hidden');
    signatureBox.classList.add('hidden');
    responseChoices.classList.remove('hidden');
  }

  // Restore saved signature if she already signed earlier
  const savedSignature = localStorage.getItem('risha_apology_signed');
  if (savedSignature) {
    const parsed = JSON.parse(savedSignature);
    renderSealedState(parsed.name, parsed.date);
  }

  btnAccept.addEventListener('click', function () {
    signatureBox.classList.remove('hidden');
    signatureInput.focus();
    showToast('My heart is smiling so big right now ♡');
  });

  btnDecline.addEventListener('click', function () {
    kissesRemaining = 1000;
    renderKissesPenalty();
    showToast('Hehe caught you! 1,000 kisses owed to Akash 😘💋');
  });

  signatureInput.addEventListener('input', function () {
    const val = this.value.trim();
    signaturePreview.textContent = val || 'Risha';
  });

  sealSignature.addEventListener('click', function () {
    const signedName = signatureInput.value.trim() || 'Risha';
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    localStorage.setItem('risha_apology_signed', JSON.stringify({ name: signedName, date: today }));
    renderSealedState(signedName, today);
    triggerLoveShower('seal');
    showToast('Sealed with love forever, ' + signedName + '! Mmwahh 💋');
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); }), {threshold:.14});
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
})();