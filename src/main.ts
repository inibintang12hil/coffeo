import { Product, CartItem } from './types';
import { RECENT_PRODUCTS, CATEGORY_PRODUCTS } from './data';

// --- Global Application States ---
let cart: CartItem[] = [];
let favorites: string[] = []; // List of product IDs
let activeSpecialsTab = 'Accessories';
let waPhoneNumber = '+628123456789';

// --- LocalStorage Keys ---
const STORAGE_CART_KEY = 'coffeo_v2_cart';
const STORAGE_FAVORITES_KEY = 'coffeo_v2_favorites';
const STORAGE_PHONE_KEY = 'coffeo_v2_phone';

// --- Initialization ---
function initApp() {
  // Load local state
  try {
    const savedCart = localStorage.getItem(STORAGE_CART_KEY);
    if (savedCart) cart = JSON.parse(savedCart);

    const savedFavs = localStorage.getItem(STORAGE_FAVORITES_KEY);
    if (savedFavs) favorites = JSON.parse(savedFavs);

    const savedPhone = localStorage.getItem(STORAGE_PHONE_KEY);
    if (savedPhone) waPhoneNumber = savedPhone;
  } catch (err) {
    console.error('Error restoring localStorage states:', err);
  }

  // Bind all static UI triggers
  setupEventListeners();

  // Render original catalogs
  renderRecentProducts();
  renderSpecialsTabs();
  renderSpecialsProductsGrid();

  // Synchronize cart counter badges and drawer rows
  updateCartMetrics();
  updateFavoritesBadge();

  // Pre-fill phone variable input setting
  const waPhoneInput = document.getElementById('wa-phone-input') as HTMLInputElement;
  if (waPhoneInput) {
    waPhoneInput.value = waPhoneNumber;
  }
}

// --- Vector Mockup SVG Renderers ---
function getCoffeeBagSVG(style: 'white' | 'pink' | 'brown' | 'dark' = 'white', name: string): string {
  let bagColor = '#EAE2D5';
  let labelColor = '#FAF7F2';
  let textColor = '#2E1B15';
  let accentColor = '#C99E75';

  if (style === 'pink') {
    bagColor = '#F6DFD3';
    labelColor = '#2E1B15';
    textColor = '#FAF7F2';
    accentColor = '#FFFFFF';
  } else if (style === 'brown') {
    bagColor = '#43271f';
    labelColor = '#FAF7F2';
    textColor = '#2E1B15';
    accentColor = '#C99E75';
  } else if (style === 'dark') {
    bagColor = '#1F120E';
    labelColor = '#2E1B15';
    textColor = '#C99E75';
    accentColor = '#FFFFFF';
  }

  return `
    <svg viewBox="0 0 160 220" class="w-full h-full drop-shadow-xl hover:rotate-1 duration-300">
      <!-- Shadow -->
      <ellipse cx="80" cy="205" rx="55" ry="9" fill="black" opacity="0.12" />
      
      <!-- Bag Body Shape -->
      <path d="M40,25 L120,25 C132,25 138,30 135,45 L118,195 C116,202 110,205 100,205 L60,205 C50,205 44,202 42,195 L25,45 C22,30 28,25 40,25 Z" fill="${bagColor}" />
      
      <!-- Fold lines -->
      <path d="M40,25 L25,45" stroke="rgba(0,0,0,0.15)" stroke-width="2" />
      <path d="M120,25 L135,45" stroke="rgba(0,0,0,0.15)" stroke-width="2" />
      <path d="M25,45 L135,45" stroke="rgba(0,0,0,0.1)" stroke-width="1.5" />
      
      <!-- Sealed Top Clip -->
      <rect x="35" y="15" width="90" height="10" rx="3" fill="#2E1B15" />
      <line x1="45" y1="20" x2="115" y2="20" stroke="${accentColor}" stroke-dasharray="3 3" />
      
      <!-- Label Graphic -->
      <rect x="42" y="70" width="76" height="95" rx="8" fill="${labelColor}" stroke="${accentColor}" stroke-width="1.5" />
      
      <!-- Label Details -->
      <circle cx="80" cy="90" r="10" fill="${textColor}" />
      <path d="M78,90 Q80,84 82,90 Q84,96 82,90" stroke="${labelColor}" stroke-width="1" fill="none" />
      <circle cx="80" cy="90" r="1.5" fill="${accentColor}" />
      
      <!-- Mini branding font labels -->
      <text x="80" y="115" font-family="'Space Grotesk', sans-serif" font-weight="900" font-size="7.5" text-anchor="middle" fill="${textColor}">COFFEO</text>
      <text x="80" y="125" font-family="sans-serif" font-weight="700" font-size="5" tracking="0.5" text-anchor="middle" fill="${accentColor}" opacity="0.9">PREMIUM BLEND</text>
      
      <line x1="52" y1="135" x2="108" y2="135" stroke="${textColor}" opacity="0.15" />
      <text x="80" y="146" font-family="sans-serif" font-size="4.5" text-anchor="middle" fill="${textColor}" class="capitalize font-medium">${name.slice(0, 15)}...</text>
      <text x="80" y="154" font-family="sans-serif" font-weight="600" font-size="4" text-anchor="middle" fill="${accentColor}">EST - 2026</text>
    </svg>
  `;
}

function getEquipmentSVG(type: string = 'moka'): string {
  if (type === 'cup') {
    return `
      <svg viewBox="0 0 160 220" class="w-full h-full drop-shadow-lg">
        <ellipse cx="80" cy="180" rx="40" ry="6" fill="black" opacity="0.1" />
        <!-- Cup shape -->
        <path d="M45,85 L115,85 C115,85 110,175 80,175 C50,175 45,85 45,85 Z" fill="#EAE2D5" stroke="#2E1B15" stroke-width="3" />
        <path d="M50,95 L110,95" stroke="#2E1B15" stroke-dasharray="2 2" />
        <!-- Handle -->
        <path d="M115,100 C135,100 135,145 115,145" fill="none" stroke="#2E1B15" stroke-width="3.5" />
        <!-- Dynamic coffee soup heat waves -->
        <path d="M65,70 Q70,60 65,50" fill="none" stroke="#C99E75" stroke-width="2" stroke-linecap="round" class="animate-pulse" />
        <path d="M80,65 Q85,55 80,45" fill="none" stroke="#C99E75" stroke-width="2" stroke-linecap="round" class="animate-pulse" />
        <path d="M95,72 Q100,62 95,52" fill="none" stroke="#C99E75" stroke-width="2" stroke-linecap="round" class="animate-pulse" />
        <!-- Smart Badge details -->
        <circle cx="80" cy="130" r="12" fill="#2E1B15" />
        <text x="80" y="133" font-family="monospace" font-size="7" font-weight="bold" fill="#FAF7F2" text-anchor="middle">55°C</text>
      </svg>
    `;
  }
  
  if (type === 'press') {
    return `
      <svg viewBox="0 0 160 220" class="w-full h-full drop-shadow-lg">
        <ellipse cx="80" cy="195" rx="35" ry="5" fill="black" opacity="0.12" />
        <!-- Metal frame/plunger base -->
        <rect x="55" y="60" width="50" height="130" rx="3" fill="none" stroke="#2E1B15" stroke-width="3.5" />
        <!-- Glass body background -->
        <rect x="58" y="65" width="44" height="120" rx="2" fill="#EAE2D5" opacity="0.6" />
        <!-- Liquid Level -->
        <rect x="58" y="115" width="44" height="70" fill="#43271f" opacity="0.85" />
        <!-- Pourer spout -->
        <path d="M53,60 L45,55 L55,65 Z" fill="#2E1B15" />
        <!-- Filter shaft plunger rod -->
        <line x1="80" y1="25" x2="80" y2="120" stroke="#2E1B15" stroke-width="3" />
        <circle cx="80" cy="22" r="8" fill="#C99E75" stroke="#2E1B15" stroke-width="2.5" />
        <!-- Plunger mesh lines -->
        <rect x="58" y="112" width="44" height="6" fill="#2E1B15" />
        <!-- Handle on right -->
        <path d="M105,75 L125,75 L125,160 L105,160" fill="none" stroke="#2E1B15" stroke-width="3.5" stroke-linejoin="round" />
      </svg>
    `;
  }

  // default moka pot
  return `
    <svg viewBox="0 0 160 220" class="w-full h-full drop-shadow-xl">
      <ellipse cx="80" cy="190" rx="42" ry="6" fill="black" opacity="0.14" />
      <!-- Upper pot -->
      <path d="M50,110 L110,110 L102,50 L58,50 Z" fill="#EAE2D5" stroke="#2E1B15" stroke-width="3" stroke-linejoin="round" />
      <!-- Lid & Knob -->
      <path d="M54,50 Q80,42 106,50 Z" fill="#2E1B15" />
      <circle cx="80" cy="38" r="6" fill="#C99E75" stroke="#2E1B15" stroke-width="1.5" />
      <!-- Lower boiler chamber -->
      <path d="M48,125 L112,125 L104,185 L56,185 Z" fill="#C99E75" stroke="#2E1B15" stroke-width="3" stroke-linejoin="round" />
      <!-- Nut clasp waistband -->
      <rect x="50" y="110" width="60" height="15" rx="2" fill="#2E1B15" />
      <!-- Handle -->
      <path d="M110,65 C135,70 135,130 110,135" fill="none" stroke="#2E1B15" stroke-width="3.5" />
      <!-- Mouth spout -->
      <path d="M50,65 L36,58 L46,80 Z" fill="#FAF7F2" stroke="#2E1B15" stroke-width="2.5" />
    </svg>
  `;
}

function getOtherProductSVG(name: string): string {
  return `
    <svg viewBox="0 0 160 220" class="w-full h-full drop-shadow-md">
      <!-- Shadow -->
      <ellipse cx="80" cy="180" rx="40" ry="6" fill="black" opacity="0.1" />
      <!-- Graphic circle back -->
      <circle cx="80" cy="110" r="45" fill="#F6DFD3" />
      <path d="M50,120 L110,120 C110,120 100,165 80,165 C60,165 50,120 50,120 Z" fill="#2E1B15" />
      <!-- Cute leaf silhouette -->
      <path d="M80,75 C95,75 95,100 80,105 C65,100 65,75 80,75 Z" fill="#C99E75" opacity="0.9" />
      <text x="80" y="110" font-family="'Space Grotesk', sans-serif" font-weight="900" font-size="8" text-anchor="middle" fill="#FAF7F2">COFFEO</text>
    </svg>
  `;
}

// --- Dynamic Core UI Rendering Pipelines ---
function renderRecentProducts() {
  const container = document.getElementById('recent-products-grid');
  if (!container) return;

  container.innerHTML = RECENT_PRODUCTS.map(product => {
    const isLiked = favorites.includes(product.id);
    let previewSVG = '';

    if (product.type === 'bag') {
      previewSVG = getCoffeeBagSVG(product.bagStyle, product.name);
    } else if (product.type === 'equipment') {
      previewSVG = getEquipmentSVG(product.image);
    } else {
      previewSVG = getOtherProductSVG(product.name);
    }

    return `
      <!-- Product Card Body Container -->
      <div class="group relative rounded-[2rem] bg-white border border-[#2E1B15]/5 hover:border-[#2E1B15]/10 p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 text-left flex-shrink-0">
        
        <!-- Frame container with light layout spacer -->
        <div class="relative bg-[#F4EFE6]/70 rounded-[1.5rem] p-4 flex items-center justify-center min-h-[220px]">
          
          <!-- Badge overlay optionally -->
          <span class="absolute top-3 left-3 bg-[#2E1B15] text-[#C99E75] font-display font-bold text-[9px] px-2.0 py-1.0 rounded-md tracking-widest uppercase z-10">
            RECENT
          </span>

          <!-- Heart indicator button -->
          <button data-like-id="${product.id}" class="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white text-rose-500 rounded-full shadow-sm hover:scale-105 active:scale-95 duration-200 cursor-pointer z-10" title="Add to wish list">
            <svg class="w-4 h-4" fill="${isLiked ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.31a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <!-- SVG Visual Container -->
          <div class="w-36 h-44 flex items-center justify-center">
            ${previewSVG}
          </div>
        </div>

        <!-- Information and action grid layout -->
        <div class="mt-5 space-y-3.5">
          <div class="flex justify-between items-start gap-2">
            <div>
              <span class="text-[9px] font-mono font-bold uppercase text-[#C99E75] tracking-wider">${product.category}</span>
              <h3 class="font-display font-extrabold text-base text-[#2E1B15] leading-tight group-hover:text-amber-950 duration-200 mt-0.5">
                ${product.name}
              </h3>
            </div>
            
            <span class="text-base font-mono font-black text-[#2E1B15] shrink-0">
              $${product.price ? product.price.toFixed(2) : '12.00'}
            </span>
          </div>

          <!-- Description snippet -->
          <p class="font-sans text-[11px] text-[#2E1B15]/55 leading-relaxed line-clamp-2">
            ${product.description}
          </p>

          <!-- CTA Basket trigger -->
          <button data-add-id="${product.id}" class="w-full flex items-center justify-center space-x-2 py-3 bg-[#FAF7F2] hover:bg-[#2E1B15] border border-[#2E1B15]/10 hover:border-transparent text-[#2E1B15] hover:text-white font-display font-semibold text-[10px] tracking-wider uppercase rounded-xl transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98]">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add to Basket</span>
          </button>
        </div>

      </div>
    `;
  }).join('');

  // Re-bind click handlers for dynamic buttons
  setupInteractiveGridButtons(container);
}

function renderSpecialsTabs() {
  const container = document.getElementById('specials-tabs-container');
  if (!container) return;

  const categories = ['Accessories', 'Coffee beans', 'Apparel', 'Instant Coffee', 'Boundle'];
  
  container.innerHTML = categories.map(cat => {
    const isActive = cat === activeSpecialsTab;
    return `
      <button
        data-cat-tab="${cat}"
        class="pb-4 font-display font-medium text-xs sm:text-sm uppercase tracking-widest border-b-2 transition-all duration-300 relative cursor-pointer ${
          isActive 
            ? 'border-[#2E1B15] text-[#2E1B15] font-black' 
            : 'border-transparent text-[#2E1B15]/50 hover:text-[#2E1B15]'
        }"
      >
        <span>${cat}</span>
        ${isActive ? '<span class="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C99E75] animate-scale-x"></span>' : ''}
      </button>
    `;
  }).join('');

  // Bind category switcher events
  container.querySelectorAll('[data-cat-tab]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selected = (e.currentTarget as HTMLButtonElement).getAttribute('data-cat-tab');
      if (selected) {
        activeSpecialsTab = selected;
        renderSpecialsTabs();
        
        // Stagger fade-out grid transition for polish
        const grid = document.getElementById('specials-products-grid');
        if (grid) {
          grid.style.opacity = '0';
          setTimeout(() => {
            renderSpecialsProductsGrid();
            grid.style.opacity = '1';
          }, 150);
        } else {
          renderSpecialsProductsGrid();
        }
      }
    });
  });
}

function renderSpecialsProductsGrid() {
  const container = document.getElementById('specials-products-grid');
  if (!container) return;

  // Retrieve products from data structure
  const list = CATEGORY_PRODUCTS[activeSpecialsTab] || [];
  
  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center space-y-2">
        <svg class="w-8 h-8 text-[#2E1B15]/30 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547" />
        </svg>
        <span class="block text-xs font-mono text-[#2E1B15]/45 uppercase">No special products available right now</span>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(product => {
    const isLiked = favorites.includes(product.id);
    let previewSVG = '';

    if (product.type === 'bag') {
      previewSVG = getCoffeeBagSVG(product.bagStyle, product.name);
    } else if (product.type === 'equipment') {
      previewSVG = getEquipmentSVG(product.image);
    } else {
      previewSVG = getOtherProductSVG(product.name);
    }

    // Original crossed-out price layout
    const originalPriceHtml = product.originalPrice 
      ? `
        <span class="text-xs font-mono text-[#2E1B15]/35 line-through align-middle">
          $${product.originalPrice.toFixed(2)}
        </span>
      `
      : '';

    // Beautiful badge
    let badgeHtml = '';
    if (product.badge) {
      const displayVal = product.badge.replace('%20', '%20 OFF');
      badgeHtml = `
        <span class="absolute top-3 left-3 bg-[#C99E75] text-[#2E1B15] font-display font-extrabold text-[9px] px-2 py-0.5 rounded-md tracking-wider uppercase z-10 shadow-sm">
          ${displayVal}
        </span>
      `;
    }

    return `
      <!-- Grid card item -->
      <div class="group relative rounded-[2rem] bg-white border border-[#2E1B15]/5 hover:border-[#2E1B15]/10 p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 text-left flex-shrink-0">
        
        <div class="relative bg-[#F4EFE6]/70 rounded-[1.5rem] p-4 flex items-center justify-center min-h-[220px]">
          ${badgeHtml}

          <!-- Wishlist toggle -->
          <button data-like-id="${product.id}" class="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white text-rose-500 rounded-full shadow-sm hover:scale-105 active:scale-95 duration-200 cursor-pointer z-10" title="Add to wish list">
            <svg class="w-4 h-4" fill="${isLiked ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.31a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <!-- SVG -->
          <div class="w-36 h-44 flex items-center justify-center">
            ${previewSVG}
          </div>
        </div>

        <div class="mt-5 space-y-3">
          <div class="flex justify-between items-start gap-2">
            <div>
              <span class="text-[9px] font-mono font-bold uppercase text-[#C99E75] tracking-wider">${product.category}</span>
              <h3 class="font-display font-extrabold text-sm sm:text-base text-[#2E1B15] leading-tight group-hover:text-amber-950 duration-200 mt-0.5">
                ${product.name}
              </h3>
            </div>
            
            <div class="flex flex-col items-end shrink-0">
              <span class="text-base font-mono font-black text-[#2E1B15]">
                $${product.price.toFixed(2)}
              </span>
              ${originalPriceHtml}
            </div>
          </div>

          <p class="font-sans text-[11px] text-[#2E1B15]/55 leading-relaxed line-clamp-2">
            ${product.description}
          </p>

          <button data-add-id="${product.id}" class="w-full flex items-center justify-center space-x-2 py-3 bg-[#FAF7F2] hover:bg-[#2E1B15] border border-[#2E1B15]/10 hover:border-transparent text-[#2E1B15] hover:text-white font-display font-semibold text-[10px] tracking-wider uppercase rounded-xl transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98]">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add to Basket</span>
          </button>
        </div>

      </div>
    `;
  }).join('');

  setupInteractiveGridButtons(container);
}

// --- Handler attachments for products lists ---
function setupInteractiveGridButtons(container: HTMLElement) {
  // Add to basket triggers
  container.querySelectorAll('[data-add-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-add-id');
      if (id) {
        addProductToCartById(id);
      }
    });
  });

  // Love wishlist triggers
  container.querySelectorAll('[data-like-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-like-id');
      if (id) {
        toggleWishlistState(id);
      }
    });
  });
}

// --- State Handlers (Business logic) ---
function addProductToCartById(id: string) {
  // Find product either in RECENT_PRODUCTS or specials CATEGORY_PRODUCTS
  let product: Product | undefined = RECENT_PRODUCTS.find(p => p.id === id);
  if (!product) {
    // search key segments
    for (const cat in CATEGORY_PRODUCTS) {
      const found = CATEGORY_PRODUCTS[cat].find(p => p.id === id);
      if (found) {
        product = found;
        break;
      }
    }
  }

  if (!product) return;

  const existing = cart.find(item => item.product.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }

  // Save State
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  
  // Reactively Update
  updateCartMetrics();
  flyingToastNotification(`Added "${product.name}" to your basket!`);
}

function toggleWishlistState(id: string) {
  const index = favorites.indexOf(id);
  let liked = false;
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
    liked = true;
  }

  // Save State
  localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favorites));
  updateFavoritesBadge();

  // Re-display active frames to preserve heart colors
  renderRecentProducts();
  renderSpecialsProductsGrid();

  const titleText = liked ? 'Product loved and added to wishlist!' : 'Removed from wishlist';
  flyingToastNotification(titleText);
}

function updateFavoritesBadge() {
  const favBadge = document.getElementById('favorites-badge');
  if (favBadge) {
    const total = favorites.length;
    if (total > 0) {
      favBadge.textContent = total.toString();
      favBadge.style.opacity = '1';
      favBadge.style.transform = 'scale(1)';
    } else {
      favBadge.style.opacity = '0';
      favBadge.style.transform = 'scale(0.75)';
    }
  }
}

function updateCartMetrics() {
  const totalQty = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Sync badges
  const badges = ['cart-badge', 'mobile-cart-badge'];
  badges.forEach(id => {
    const b = document.getElementById(id);
    if (b) {
      if (totalQty > 0) {
        b.textContent = totalQty.toString();
        b.style.opacity = '1';
        b.style.transform = 'scale(1)';
      } else {
        b.style.opacity = '0';
        b.style.transform = 'scale(0.75)';
      }
    }
  });

  // Sync basket count text inside Drawer header
  const countSpan = document.getElementById('cart-drawer-count');
  if (countSpan) {
    countSpan.textContent = `${totalQty} item${totalQty !== 1 ? 's' : ''}`;
  }

  // Re-render basket list inside dynamic drawer
  renderCartDrawerItems();
}

function renderCartDrawerItems() {
  const container = document.getElementById('cart-items-scroller');
  const footerSec = document.getElementById('cart-footer');
  if (!container || !footerSec) return;

  if (cart.length === 0) {
    footerSec.classList.add('hidden');
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div class="w-16 h-16 rounded-full bg-[#2E1B15]/5 flex items-center justify-center text-[#2E1B15]/30">
          <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <div class="space-y-1">
          <h4 class="font-display font-bold text-sm text-[#2E1B15]">Your basket is empty</h4>
          <p class="text-xs text-[#2E1B15]/50 leading-relaxed max-w-xs">
            Add items to get started. Roasters are standing by for your direct on-demand roast.
          </p>
        </div>
        <button data-close-drawer-inner class="px-5 py-2.5 bg-[#2E1B15] text-[#FAF7F2] font-display font-semibold text-[10px] tracking-wider uppercase rounded-full shadow-sm hover:bg-[#43271f] cursor-pointer">
          Continue shopping
        </button>
      </div>
    `;

    // Connect trigger close btn inside empty state
    container.querySelector('[data-close-drawer-inner]')?.addEventListener('click', () => {
      toggleCartDrawer(false);
    });
    return;
  }

  // Show calculations footer
  footerSec.classList.remove('hidden');

  let subtotal = 0;
  
  container.innerHTML = cart.map((item, index) => {
    const cost = item.product.price * item.quantity;
    subtotal += cost;

    let visualMini = '';
    if (item.product.type === 'bag') {
      visualMini = getCoffeeBagSVG(item.product.bagStyle, item.product.name);
    } else if (item.product.type === 'equipment') {
      visualMini = getEquipmentSVG(item.product.image);
    } else {
      visualMini = getOtherProductSVG(item.product.name);
    }

    return `
      <!-- Cart Drawer Item Row -->
      <div class="flex items-center space-x-4 pb-4 border-b border-[#2E1B15]/5 text-left">
        
        <!-- Thumbnail graphic frame -->
        <div class="w-16 h-20 bg-[#F4EFE6]/70 rounded-xl p-1.5 shrink-0 flex items-center justify-center relative">
          ${visualMini}
        </div>

        <!-- Name column -->
        <div class="flex-1 space-y-1">
          <span class="block text-[8px] font-mono font-bold text-[#C99E75] uppercase">${item.product.category}</span>
          <h4 class="font-display font-bold text-xs text-[#2E1B15] leading-tight line-clamp-2">
            ${item.product.name}
          </h4>
          <span class="block font-mono text-xs font-bold text-[#2E1B15]/75">
            $${item.product.price.toFixed(2)}
          </span>
        </div>

        <!-- Quantity manipulator triggers -->
        <div class="flex flex-col items-end space-y-2 shrink-0">
          <div class="flex items-center bg-white border border-[#2E1B15]/10 rounded-full p-0.5">
            <button data-qty-dec="${index}" class="w-6 h-6 rounded-full hover:bg-black/5 text-[#2E1B15] font-bold text-xs flex items-center justify-center cursor-pointer">
              -
            </button>
            <span class="w-6 text-center font-mono text-xs font-semibold text-[#2E1B15]">
              ${item.quantity}
            </span>
            <button data-qty-inc="${index}" class="w-6 h-6 rounded-full hover:bg-black/5 text-[#2E1B15] font-bold text-xs flex items-center justify-center cursor-pointer">
              +
            </button>
          </div>

          <button data-qty-remove="${index}" class="text-[10px] font-mono text-rose-500 hover:text-rose-700 flex items-center space-x-1 cursor-pointer">
            <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Remove</span>
          </button>
        </div>

      </div>
    `;
  }).join('');

  // Update Invoicing numbers
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + tax;

  const subtotalText = document.getElementById('invoice-subtotal');
  const taxText = document.getElementById('invoice-tax');
  const totalText = document.getElementById('invoice-total');

  if (subtotalText) subtotalText.textContent = `$${subtotal.toFixed(2)}`;
  if (taxText) taxText.textContent = `$${tax.toFixed(2)}`;
  if (totalText) totalText.textContent = `$${grandTotal.toFixed(2)}`;

  // Bind dynamic quantity manipulation buttons inside Cart rows
  container.querySelectorAll('[data-qty-dec]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt((e.currentTarget as HTMLButtonElement).getAttribute('data-qty-dec') || '0');
      if (cart[idx]) {
        cart[idx].quantity -= 1;
        if (cart[idx].quantity < 1) {
          cart.splice(idx, 1);
        }
        localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        updateCartMetrics();
      }
    });
  });

  container.querySelectorAll('[data-qty-inc]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt((e.currentTarget as HTMLButtonElement).getAttribute('data-qty-inc') || '0');
      if (cart[idx]) {
        cart[idx].quantity += 1;
        localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        updateCartMetrics();
      }
    });
  });

  container.querySelectorAll('[data-qty-remove]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt((e.currentTarget as HTMLButtonElement).getAttribute('data-qty-remove') || '0');
      if (cart[idx]) {
        cart.splice(idx, 1);
        localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        updateCartMetrics();
        flyingToastNotification('Item removed from basket');
      }
    });
  });
}

// --- Triggering Toggle States ---
function toggleCartDrawer(open: boolean) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (!drawer || !overlay) return;

  if (open) {
    drawer.classList.remove('translate-x-full');
    overlay.classList.add('active');
  } else {
    drawer.classList.add('translate-x-full');
    overlay.classList.remove('active');
  }
}

// --- Floating feedback messages generator ---
let toastTimer: any = null;
function flyingToastNotification(text: string) {
  const toast = document.getElementById('toast-notice');
  const label = document.getElementById('toast-text');
  if (!toast || !label) return;

  if (toastTimer) clearTimeout(toastTimer);

  label.textContent = text;
  toast.classList.add('active');

  toastTimer = setTimeout(() => {
    toast.classList.remove('active');
  }, 2300);
}

// --- WhatsApp checkout formatter and API dispatches ---
function handleCheckoutWhatsApp() {
  if (cart.length === 0) {
    flyingToastNotification('Please add some coffee items first!');
    return;
  }

  const shippingInput = document.getElementById('cart-shipping-address') as HTMLInputElement;
  const address = shippingInput?.value.trim() || 'Not specified (Pick up in-store)';

  let subtotal = 0;
  let itemsBreakdown = '';

  cart.forEach((item, idx) => {
    const cost = item.product.price * item.quantity;
    subtotal += cost;
    itemsBreakdown += `${idx + 1}. *${item.product.name}* (x${item.quantity}) — $${cost.toFixed(2)}\n`;
  });

  const tax = subtotal * 0.1;
  const grandTotal = subtotal + tax;

  // Pretty elegant WhatsApp template format
  const messageTemplate = `☕ *COFFEO SHOP — ORDER RECEIPT* ☕\n` +
    `--------------------------------------\n` +
    `Here is my premium order list:\n\n` +
    `${itemsBreakdown}\n` +
    `--------------------------------------\n` +
    `💰 *Subtotal:* $${subtotal.toFixed(2)}\n` +
    `✨ *Tax (10%):* $${tax.toFixed(2)}\n` +
    `🚚 *Shipping:* FREE SAME-DAY\n` +
    `⭐ *Grand Total:* *$${grandTotal.toFixed(2)}*\n\n` +
    `📍 *Delivery Address:* ${address}\n\n` +
    `Thank you! Please process my on-demand roast! 🔥`;

  const encodedMsg = encodeURIComponent(messageTemplate);
  
  // Format numeric phone safely
  const cleanPhone = waPhoneNumber.replace(/\+/g, '').replace(/[^0-9]/g, '');
  
  const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMsg}`;

  // Redirect to WhatsApp interface safely
  window.open(waUrl, '_blank');
}

// --- Static Trigger Linkers ---
function setupEventListeners() {
  
  // Toggle cart drawer events
  const cartTrigger = document.getElementById('cart-trigger-btn');
  const mobCartTrigger = document.getElementById('mobile-cart-trigger-btn');
  const cartClose = document.getElementById('cart-close-btn');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  
  cartTrigger?.addEventListener('click', () => toggleCartDrawer(true));
  mobCartTrigger?.addEventListener('click', () => toggleCartDrawer(true));
  cartClose?.addEventListener('click', () => toggleCartDrawer(false));
  cartOverlay?.addEventListener('click', () => toggleCartDrawer(false));

  // Toggle Settings Inside Basket Drawer
  const settingsBtn = document.getElementById('cart-settings-btn');
  const configPanel = document.getElementById('cart-config-panel');
  
  settingsBtn?.addEventListener('click', () => {
    if (configPanel) {
      if (configPanel.classList.contains('hidden')) {
        configPanel.classList.remove('hidden');
      } else {
        configPanel.classList.add('hidden');
      }
    }
  });

  // Track dynamic changes to phone input settings
  const waPhoneInput = document.getElementById('wa-phone-input');
  waPhoneInput?.addEventListener('input', (e) => {
    const val = (e.target as HTMLInputElement).value;
    if (val.trim()) {
      waPhoneNumber = val.trim();
      localStorage.setItem(STORAGE_PHONE_KEY, waPhoneNumber);
    }
  });

  // Basket cleaner CTA
  const clearBtn = document.getElementById('cart-clear-btn');
  clearBtn?.addEventListener('click', () => {
    if (confirm('Are you sure you want to empty your entire basket?')) {
      cart = [];
      localStorage.removeItem(STORAGE_CART_KEY);
      updateCartMetrics();
      flyingToastNotification('Basket cleared');
    }
  });

  // Navigation logo click scrolls back to top
  const logo = document.getElementById('nav-logo-btn');
  logo?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Smooth scroll helper for section buttons (e.g., [data-scroll="section-id"])
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = (e.currentTarget as HTMLButtonElement).getAttribute('data-scroll');
      if (targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          // Adjust scroll for sticky header offset
          const offset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Close mobile drawer if active
          const mobileMenu = document.getElementById('mobile-dropdown-pane');
          if (mobileMenu) mobileMenu.classList.add('hidden');
        }
      }
    });
  });

  // Mobile menu drawer toggle
  const mobToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-dropdown-pane');
  
  mobToggle?.addEventListener('click', () => {
    if (mobileMenu) {
      if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
      }
    }
  });

  // Newsletter subscription submit validation callback
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterFormContainer = document.getElementById('newsletter-form-container');
  
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email-input') as HTMLInputElement;
    const email = emailInput?.value.trim();

    if (email) {
      // Transition email input container to show active voucher coupon copy code block!
      if (newsletterFormContainer) {
        newsletterFormContainer.innerHTML = `
          <div class="p-6 bg-white rounded-3xl border border-[#C99E75]/30 text-center space-y-3 shadow-md animate-fade-in text-left">
            <div class="flex items-center space-x-2 text-emerald-600">
              <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="font-display font-bold text-xs tracking-wider uppercase">Subscription Active!</span>
            </div>
            <p class="text-xs text-[#2E1B15]/80">
              Congratulations! Copy the voucher promo code below to checkout with your %25 discount.
            </p>
            <div class="flex items-center justify-between bg-[#FAF7F2] rounded-xl px-4 py-2.5 border border-dashed border-[#C99E75]">
              <span id="coupon-code" class="font-mono font-black text-sm text-[#2E1B15] tracking-widest select-all">COFFEO25OFF</span>
              <button id="copy-coupon-btn" class="text-[10px] font-mono font-bold text-[#C99E75] uppercase hover:text-[#2E1B15] cursor-pointer">
                Copy
              </button>
            </div>
          </div>
        `;

        // Bind copy click
        const copyBtn = document.getElementById('copy-coupon-btn');
        copyBtn?.addEventListener('click', () => {
          navigator.clipboard.writeText('COFFEO25OFF');
          flyingToastNotification('Coupon code COFFEO25OFF copied!');
        });
      }
    }
  });

  // WhatsApp dispatch button inside cart drawer summary
  const checkoutBtn = document.getElementById('whatsapp-checkout-btn');
  checkoutBtn?.addEventListener('click', () => {
    handleCheckoutWhatsApp();
  });
}

// --- Start App ---
document.addEventListener('DOMContentLoaded', initApp);
// Also invoke immediately to secure instant load in Vite dev cycle
initApp();
