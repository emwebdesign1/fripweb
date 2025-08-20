// Gérer le changement d'image principale
const mainImage = document.getElementById('main-image');
const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    mainImage.src = thumb.src;
    thumbnails.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

// Gérer le bouton favoris
const favoriteBtn = document.getElementById('favorite-btn');
let isFavorite = false;

favoriteBtn.addEventListener('click', () => {
  isFavorite = !isFavorite;
  favoriteBtn.textContent = isFavorite ? '💖' : '❤️';
});

// Gérer le bouton "Faire une offre"
document.getElementById('submit-offer').addEventListener('click', () => {
  const offerValue = document.getElementById('offer-input').value;
  if (offerValue) {
    alert(`Offre de CHF ${offerValue} envoyée !`);
    document.getElementById('offer-input').value = '';
  } else {
    alert("Veuillez entrer un montant.");
  }
});

// Popup logique
const offerPopup = document.getElementById("offer-popup");
const offerBtn = document.getElementById("submit-offer");
const popupInput = document.getElementById("popup-offer-input");
const popupSendBtn = document.getElementById("popup-send-offer");
const popupCancelBtn = document.getElementById("popup-cancel");

offerBtn.addEventListener("click", () => {
  offerPopup.classList.remove("hidden");
});

popupCancelBtn.addEventListener("click", () => {
  offerPopup.classList.add("hidden");
});

popupSendBtn.addEventListener("click", () => {
  const value = popupInput.value;
  if (value) {
    alert(`Offre de CHF ${value} envoyée !`);
    popupInput.value = "";
    offerPopup.classList.add("hidden");
  } else {
    alert("Veuillez entrer un montant.");
  }
});

// Redirection messagerie
function redirectToMessages() {
  window.location.href = "message.html?user=marie";
}

document.addEventListener('DOMContentLoaded', function() {
  const track = document.querySelector('.carousel-track');
  const leftArrow = document.querySelector('.carousel-arrow.left');
  const rightArrow = document.querySelector('.carousel-arrow.right');
  const scrollAmount = 240; // largeur d'un item + gap

  leftArrow.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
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

