document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const showRegister = document.getElementById("show-register");
  const showLogin = document.getElementById("show-login");
  const formTitle = document.getElementById("form-title");

  showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.classList.remove("active");
    registerForm.classList.add("active");
    formTitle.textContent = "S'inscrire";
  });

  showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerForm.classList.remove("active");
    loginForm.classList.add("active");
    formTitle.textContent = "Connexion";
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Connexion - fonctionnalité à implémenter");
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Inscription - fonctionnalité à implémenter");
  });
});

// --- MENU HAMBURGER MOBILE ---
(function(){
  const btn = document.querySelector('.hamburger');
  const nav = document.getElementById('main-nav');
  const backdrop = document.querySelector('.backdrop');
  if(!btn || !nav || !backdrop) return;
  const openMenu = () => {
    nav.classList.add('open');
    btn.classList.add('is-active');
    btn.setAttribute('aria-expanded','true');
    backdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    nav.classList.remove('open');
    btn.classList.remove('is-active');
    btn.setAttribute('aria-expanded','false');
    backdrop.classList.remove('show');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => nav.classList.contains('open') ? closeMenu() : openMenu());
  backdrop.addEventListener('click', closeMenu);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) closeMenu(); });
})();

// --- BOUTON FAVORIS (placeholder) ---
(function(){
  const favBtn = document.querySelector('.fav-btn');
  const favCount = document.querySelector('.fav-count');
  if(!favBtn || !favCount) return;
  favBtn.addEventListener('click', ()=>{
    const n = parseInt(favCount.textContent || '0', 10) + 1;
    favCount.textContent = String(n);
    alert("Favoris : bientôt, ta liste sera enregistrée dans ton compte !");
  });
})();
