const products = [
  { id: 1, name: "Jean Slim Bleu", category: "jeans", price: "49.90 CHF", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Veste en Cuir Noire", category: "vestes", price: "120.00 CHF", image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Robe d'Été Fleurie", category: "robes", price: "79.00 CHF", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Écharpe en Laine", category: "accessoires", price: "29.00 CHF", image: "https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Jean Bootcut", category: "jeans", price: "59.90 CHF", image: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=400&q=80" },
  { id: 6, name: "Veste en Jean", category: "vestes", price: "89.50 CHF", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80" },
  { id: 7, name: "Robe Noire Classique", category: "robes", price: "99.00 CHF", image: "https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=400&q=80" },
  { id: 8, name: "Sac à Main Vintage", category: "accessoires", price: "75.00 CHF", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80" },
  { id: 9, name: "Jean Déchiré", category: "jeans", price: "65.00 CHF", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80" },
  { id: 10, name: "Veste Matelassée", category: "vestes", price: "130.00 CHF", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80" },
  { id: 11, name: "Robe Longue", category: "robes", price: "85.00 CHF", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80" },
  { id: 12, name: "Ceinture Cuir", category: "accessoires", price: "40.00 CHF", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80" },
];

const ITEMS_PER_PAGE = 8;

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".categories button");
const loadMoreBtn = document.getElementById("load-more-btn");
const priceSort = document.getElementById("price-sort");

let currentCategory = "all";
let currentSearch = "";
let currentPage = 1;
let filteredProducts = [];

// Convertir "89.50 CHF" → 89.50
function extractPrice(priceStr) {
  return parseFloat(priceStr.replace(" CHF", "").replace(",", "."));
}

function displayProducts(reset = false) {
  if (reset) {
    productGrid.innerHTML = "";
    currentPage = 1;
  }

  filteredProducts = products.filter(product => {
    const matchCategory = currentCategory === "all" || product.category === currentCategory;
    const matchSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Tri par prix
  const sortValue = priceSort.value;
  if (sortValue === "asc") {
    filteredProducts.sort((a, b) => extractPrice(a.price) - extractPrice(b.price));
  } else if (sortValue === "desc") {
    filteredProducts.sort((a, b) => extractPrice(b.price) - extractPrice(a.price));
  }

  const startIndex = 0;
  const endIndex = currentPage * ITEMS_PER_PAGE;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  productsToShow.forEach((product, index) => {
    if (!productGrid.querySelector(`[data-id="${product.id}"]`)) {
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.dataset.id = product.id;
      card.style.animation = `fadeSlideUp 0.5s ease forwards`;
      card.style.animationDelay = `${index * 0.1}s`;

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-img" />
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${product.price}</p>
          <div class="product-actions">
            <button class="add-cart-btn">Ajouter au panier</button>
            <button class="favorite-icon" title="Ajouter aux favoris">♡</button>
          </div>
        </div>
      `;

      // Redirection au clic sur la carte sauf sur les boutons
      card.addEventListener("click", () => {
        window.location.href = `produit.html?id=${product.id}`;
      });

      const addCartBtn = card.querySelector(".add-cart-btn");
      const favoriteBtn = card.querySelector(".favorite-icon");

      addCartBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Tu peux ici ajouter la logique réelle d'ajout au panier
        alert(`Produit "${product.name}" ajouté au panier !`);
      });

      favoriteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        favoriteBtn.classList.toggle("active");
      });

      productGrid.appendChild(card);
    }
  });

  if (filteredProducts.length > productsToShow.length) {
    loadMoreBtn.style.display = "inline-block";
  } else {
    loadMoreBtn.style.display = "none";
  }

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `<p style="text-align:center; width: 100%; color: #777; font-style: italic;">Aucun article trouvé</p>`;
    loadMoreBtn.style.display = "none";
  }
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.getAttribute("data-category");
    currentPage = 1;
    productGrid.innerHTML = "";
    displayProducts(true);
  });
});

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.trim();
  currentPage = 1;
  productGrid.innerHTML = "";
  displayProducts(true);
});

loadMoreBtn.addEventListener("click", () => {
  currentPage++;
  displayProducts();
});

priceSort.addEventListener("change", () => {
  displayProducts(true);
});

displayProducts(true);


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
