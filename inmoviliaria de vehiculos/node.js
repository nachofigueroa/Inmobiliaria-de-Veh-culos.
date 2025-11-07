// script.js — interactividad básica

// Theme toggle (oscuro/claro)
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
if (localStorage.getItem('theme') === 'light') {
  body.classList.remove('dark');
  body.classList.add('light');
}

themeToggle?.addEventListener('click', () => {
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark');
    body.classList.add('light');
    localStorage.setItem('theme', 'light');
  }
});

// Filtrado simple de vehículos
const applyFilters = document.getElementById('applyFilters');
applyFilters?.addEventListener('click', () => {
  const type = document.getElementById('filterType').value;
  const year = parseInt(document.getElementById('filterYear').value) || 0;
  const cards = document.querySelectorAll('#carsGrid .card');
  cards.forEach(card => {
    const cType = card.dataset.type;
    const cYear = parseInt(card.dataset.year);
    const matchType = (type === 'all') || (cType === type);
    const matchYear = cYear >= year;
    card.style.display = (matchType && matchYear) ? '' : 'none';
  });
});

// View details (simple alert o modal)
function viewDetails(name, year, price) {
  alert(`${name} — Año: ${year} — Precio: ${price}`);
}

// Contact form (no envía, sólo demo)
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Gracias! Tu mensaje fue enviado (demo).');
  contactForm.reset();
});

// Modal login/register
const loginBtn = document.getElementById('loginBtn');
const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const showRegister = document.getElementById('showRegister');
const loginFields = document.getElementById('loginFields');
const registerFields = document.getElementById('registerFields');
const modalTitle = document.getElementById('modalTitle');

loginBtn?.addEventListener('click', () => {
  authModal.setAttribute('aria-hidden', 'false');
});

closeModal?.addEventListener('click', () => {
  authModal.setAttribute('aria-hidden', 'true');
});

showRegister?.addEventListener('click', (e) => {
  e.preventDefault();
  loginFields.classList.toggle('hidden');
  registerFields.classList.toggle('hidden');
  modalTitle.textContent = registerFields.classList.contains('hidden') ? 'Iniciar sesión' : 'Registro';
});

// Registro local (demo) — guarda en localStorage (no seguro, sólo para demo escolar)
const registerBtn = document.getElementById('registerBtn');
registerBtn?.addEventListener('click', () => {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const pass = document.getElementById('regPass').value;
  if (!email || !pass) {
    alert('Completa email y contraseña');
    return;
  }
  const users = JSON.parse(localStorage.getItem('ah_users') || '[]');
  // evitar duplicados por email (mejora)
  if (users.find(u => u.email === email)) {
    alert('Este email ya está registrado (demo).');
    return;
  }
  users.push({ name, email, pass });
  localStorage.setItem('ah_users', JSON.stringify(users));
  alert('Registrado (demo). Ahora iniciá sesión.');
  // volver a login
  registerFields.classList.add('hidden');
  loginFields.classList.remove('hidden');
  modalTitle.textContent = 'Iniciar sesión';
});

// Login demo — busca en localStorage
const authForm = document.getElementById('authForm');
authForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  const users = JSON.parse(localStorage.getItem('ah_users') || '[]');
  const user = users.find(u => u.email === email && u.pass === pass);
  if (user) {
    alert(`Bienvenido ${user.name || ''} (demo)`);
    authModal.setAttribute('aria-hidden', 'true');
    // Cambiar botón a 'Mi cuenta' (ejemplo simple)
    loginBtn.textContent = 'Mi cuenta';
  } else {
    alert('Credenciales incorrectas (demo).');
  }
});
