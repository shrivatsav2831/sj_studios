// MODAL HANDLING
const modal = document.getElementById('modal');
const form = document.getElementById('registrationForm');
const eventInput = document.getElementById('eventInput');
const successMsg = document.querySelector('.success-msg');
const closeModal = document.querySelector('.close');

document.querySelectorAll('.register-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    eventInput.value = btn.dataset.event;
    modal.classList.add('show');
  });
});

closeModal.addEventListener('click', () => modal.classList.remove('show'));
window.addEventListener('click', e => { if (e.target == modal) modal.classList.remove('show'); });

// PAYMENT FIELDS
const paymentMethod = document.getElementById('paymentMethod');
const cardFields = document.getElementById('cardFields');
const upiField = document.getElementById('upiField');

paymentMethod.addEventListener('change', () => {
  if (paymentMethod.value === 'Card') {
    cardFields.style.display = 'block';
    upiField.style.display = 'none';
  } else if (paymentMethod.value === 'UPI') {
    cardFields.style.display = 'none';
    upiField.style.display = 'block';
  } else {
    cardFields.style.display = 'none';
    upiField.style.display = 'none';
  }
});

// CONFETTI
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const confettiParticles = [];
function createConfetti() {
  const colors = ['#39ff14', '#0f9e0f', '#b6ffb6'];
  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 150 + 50,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 10,
      tiltAngleIncrement: Math.random() * 0.07 + 0.05
    });
  }
}
function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach(p => {
    ctx.beginPath();
    ctx.lineWidth = p.r;
    ctx.strokeStyle = p.color;
    ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
    ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
    ctx.stroke();
    p.tilt += p.tiltAngleIncrement;
    p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
    if (p.y > confettiCanvas.height) { p.y = -10; p.x = Math.random() * confettiCanvas.width; }
  });
  requestAnimationFrame(drawConfetti);
}
function launchConfetti() {
  createConfetti(); drawConfetti();
  setTimeout(() => { confettiParticles.length = 0; ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height) }, 4000);
}

// FORM SUBMISSION
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const eventName = eventInput.value;
  const payment = paymentMethod.value;

  if (!name || !email || !phone || !payment) return alert('Please fill all required fields.');

  if (phone.length !== 10) return alert('Phone number must be exactly 10 digits.');

  if (payment === 'Card') {
    const card = document.getElementById('cardNumber').value.trim();
    const expiry = document.getElementById('expiry').value.trim();
    const cvv = document.getElementById('cvv').value.trim();
    if (!card || !expiry || !cvv) return alert('Please fill card details.');
  } else if (payment === 'UPI') {
    const upi = document.getElementById('upiId').value.trim();
    if (!upi) return alert('Please fill UPI ID.');
  }

  // ✅ GOOGLE SHEETS INTEGRATION
  const scriptURL = "https://script.google.com/macros/s/AKfycbyGuVgwU8ZBvcmNiVy-E9bXIgIxtxq_NIVOtYpd3KrfXm1EAlV39ifjwfiiiBEnyBL2/exec"; // <--- Paste your URL here
  const data = { name, email, phone, event: eventName, payment };

  fetch(scriptURL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(() => {
    successMsg.textContent = `Thank you, ${name}! Your registration for "${eventName}" with ${payment} payment is successful.`;
    form.style.display = 'none';
successMsg.textContent = `Thank you, ${name}! Your registration for "${eventName}" with ${payment} payment is successful.`;
successMsg.style.display = 'block';
successMsg.classList.add('show');  // show immediately

    launchConfetti();
  }).catch(err => alert('Error saving registration. Please try again.'));
});

// FADE-IN ON SCROLL
const fadeElements = document.querySelectorAll('#about, #events, #contact');
const eventCards = document.querySelectorAll('.event');
function checkFade() {
  const triggerBottom = window.innerHeight * 0.85;
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) el.classList.add('fade-in', 'show');
    else el.classList.add('fade-in'), el.classList.remove('show');
  });
  eventCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerBottom) { setTimeout(() => card.classList.add('show'), index * 150); }
    else card.classList.remove('show');
  });
}
window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

// SMOOTH SCROLL NAV
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// GREEN SMOKE HEADER EFFECT
const smokeCanvas = document.getElementById('headerSmoke');
const sctx = smokeCanvas.getContext('2d');
function resizeSmoke() { smokeCanvas.width = window.innerWidth; smokeCanvas.height = document.querySelector('header').offsetHeight; }
window.addEventListener('resize', resizeSmoke);
resizeSmoke();

const smokeParticles = [];
function createSmoke() {
  for (let i = 0; i < 30; i++) {
    smokeParticles.push({
      x: Math.random() * smokeCanvas.width,
      y: Math.random() * smokeCanvas.height,
      r: Math.random() * 60 + 20,
      alpha: Math.random() * 0.1 + 0.05,
      dx: Math.random() * 0.5 - 0.25,
      dy: Math.random() * 0.3 + 0.1
    });
  }
}
createSmoke();

function drawSmoke() {
  sctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
  smokeParticles.forEach(p => {
    sctx.beginPath();
    sctx.fillStyle = `rgba(57,255,20,${p.alpha})`;
    sctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    sctx.fill();
    p.x += p.dx;
    p.y -= p.dy;
    if (p.y + p.r < 0) { p.y = smokeCanvas.height + p.r; p.x = Math.random() * smokeCanvas.width; }
  });
  requestAnimationFrame(drawSmoke);
}
drawSmoke();
