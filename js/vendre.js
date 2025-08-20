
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
