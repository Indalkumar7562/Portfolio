// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Terminal typing animation
const termBody = document.getElementById('termBody');
const lines = [
  { prompt: '$ ', text: 'whoami', type: 'cmd' },
  { text: 'Indal Kumar — Full-Stack Developer', type: 'out' },
  { prompt: '$ ', text: 'cat status.txt', type: 'cmd' },
  { text: 'B.Tech CSE · 7th Sem · Parul University', type: 'out' },
  { prompt: '$ ', text: 'stack --show', type: 'cmd' },
  { text: 'React · Node.js · Express · MongoDB · PostgreSQL', type: 'out' },
];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderStatic() {
  termBody.innerHTML = lines.map(l => {
    if (l.type === 'cmd') return `<div class="line"><span class="term-prompt">${l.prompt}</span>${l.text}</div>`;
    return `<div class="line term-out">${l.text}</div>`;
  }).join('') + '<span class="caret"></span>';
}

async function typeLines() {
  let html = '';
  for (const l of lines) {
    if (l.type === 'cmd') {
      html += `<div class="line"><span class="term-prompt">${l.prompt}</span><span class="typed"></span></div>`;
      termBody.innerHTML = html;
      const typedEl = termBody.querySelector('.line:last-child .typed');
      for (let i = 0; i < l.text.length; i++) {
        typedEl.textContent += l.text[i];
        await new Promise(r => setTimeout(r, 28));
      }
      html = termBody.innerHTML;
      await new Promise(r => setTimeout(r, 200));
    } else {
      html += `<div class="line term-out">${l.text}</div>`;
      termBody.innerHTML = html;
      await new Promise(r => setTimeout(r, 260));
    }
  }
  termBody.innerHTML += '<span class="caret"></span>';
}

if (reduceMotion) {
  renderStatic();
} else {
  typeLines();
}

// Contact form — posts to the local backend (see /backend)
const API_URL = 'http://localhost:5000/api/contact';
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const formSubmit = document.getElementById('formSubmit');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const message = document.getElementById('fMessage').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = '// all fields are required';
      formStatus.className = 'form-status err';
      return;
    }

    formSubmit.disabled = true;
    formSubmit.textContent = 'sending...';
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (!res.ok) throw new Error('Request failed');
      formStatus.textContent = `✓ message sent — thanks, ${name.split(' ')[0]}!`;
      formStatus.className = 'form-status ok';
      contactForm.reset();
    } catch (err) {
      formStatus.textContent = '✗ could not reach server — is the backend running? (npm start in /backend)';
      formStatus.className = 'form-status err';
    } finally {
      formSubmit.disabled = false;
      formSubmit.textContent = 'send message';
    }
  });
}
