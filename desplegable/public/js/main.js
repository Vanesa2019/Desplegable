// main.js - Auth, estado y navegación
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');
  const loginForm = document.getElementById('login-form');
  const mainContent = document.getElementById('main-content');
  const authSection = document.getElementById('auth-section');
  const iso9001Options = document.getElementById('iso9001-options');
  const iso27001Options = document.getElementById('iso27001-options');

  const showRegister = document.getElementById('show-register');
  const showLogin = document.getElementById('show-login');
  const logoutBtn = document.getElementById('logout-btn');
  const userLabel = document.getElementById('user-label');

  // --- 🔒 Mantener sesión activa aunque retroceda o recargue ---
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (currentUser) {
    authSection.classList.add('hidden');
    mainContent.classList.remove('hidden');

    // Mostrar el bloque del usuario (arriba a la derecha)
    const userInfo = document.getElementById('user-info');
    const userName = document.getElementById('user-name');
    if (userName && userInfo) {
      userName.innerText = `${currentUser.user} (${currentUser.role})`;
      userInfo.style.display = 'flex';
    }
  }

  // Toggle forms
  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
  });

  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  });

  // Registro
  registerForm.onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('reg-usuario').value.trim();
    const pass = document.getElementById('reg-password').value.trim();
    const role = document.getElementById('reg-role').value;

    if (!user || !pass || !role) {
      alert('Completa todos los campos');
      return;
    }

    localStorage.setItem('userData', JSON.stringify({ user, pass, role }));
    alert('Usuario registrado. Ya puedes iniciar sesión.');
    registerForm.reset();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  };

  // Login
  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('login-usuario').value.trim();
    const pass = document.getElementById('login-password').value.trim();
    const data = JSON.parse(localStorage.getItem('userData'));

    if (!data || data.user !== user || data.pass !== pass) {
      document.getElementById('login-error').innerText = 'Usuario o contraseña incorrectos.';
      return;
    }

    // Guardar sesión actual
    localStorage.setItem('currentUser', JSON.stringify({ user: data.user, role: data.role }));
    _enterApp();
  };

  // Si ya hay sesión, entra directo (redundante pero útil si se recarga)
  if (localStorage.getItem('currentUser')) _enterApp();

  function _enterApp() {
    const cur = JSON.parse(localStorage.getItem('currentUser'));
    authSection.classList.add('hidden');
    mainContent.classList.remove('hidden');

    // Mostrar info del usuario arriba a la derecha
    const userInfo = document.getElementById('user-info');
    const userName = document.getElementById('user-name');
    if (userInfo && userName) {
      userName.innerText = `${cur.user} (${cur.role})`;
      userInfo.style.display = 'flex';
    }
  }

  // Logout
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    // no borrar documentos ni auditorías
    window.location.reload();
  });

  // Mostrar opciones ISO
  document.getElementById('btn-iso9001').onclick = () => {
    iso9001Options.classList.toggle('hidden');
    iso27001Options.classList.add('hidden');
  };

  document.getElementById('btn-iso27001').onclick = () => {
    iso27001Options.classList.toggle('hidden');
    iso9001Options.classList.add('hidden');
  };
});