// ==============================================================================
// SPORTINGO — ALL SPORTS. ONE HOME.
// Full Frontend JavaScript Application & Backend REST API Connector
// ==============================================================================

const API_BASE_URL = 'http://localhost:5000/api';

// 1. INITIAL SEED DATA (Used for instant zero-latency render & offline fallback)
const SPORTS_CATEGORIES = [
  { name: 'Football', icon: '⚽', color: '#10B981' },
  { name: 'Cricket', icon: '🏏', color: '#3B82F6' },
  { name: 'Badminton', icon: '🏸', color: '#EC4899' },
  { name: 'Basketball', icon: '🏀', color: '#F97316' },
  { name: 'Running', icon: '👟', color: '#8B5CF6' },
  { name: 'Swimming', icon: '🏊‍♂️', color: '#06B6D4' }
];

let PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Nike Vaporfly Pro Running Shoes',
    brand: 'Nike',
    category: 'Running Gear',
    sportType: 'Running',
    price: 8499,
    originalPrice: 10999,
    discount: 22,
    rating: 4.9,
    reviewCount: 48,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    isTrending: true
  },
  {
    id: 'prod-2',
    name: 'Adidas Al Rihla FIFA World Cup Match Ball',
    brand: 'Adidas',
    category: 'Football Equipment',
    sportType: 'Football',
    price: 2499,
    originalPrice: 3299,
    discount: 24,
    rating: 4.8,
    reviewCount: 36,
    image: 'https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=600',
    isTrending: true
  },
  {
    id: 'prod-3',
    name: 'Kookaburra Kahuna Pro English Willow Bat',
    brand: 'Kookaburra',
    category: 'Cricket Equipment',
    sportType: 'Cricket',
    price: 18500,
    originalPrice: 22000,
    discount: 16,
    rating: 5.0,
    reviewCount: 19,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600',
    isTrending: true
  },
  {
    id: 'prod-4',
    name: 'Li-Ning Windstorm 72 Carbon Badminton Racket',
    brand: 'Li-Ning',
    category: 'Badminton Equipment',
    sportType: 'Badminton',
    price: 4999,
    originalPrice: 6500,
    discount: 23,
    rating: 4.7,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600',
    isTrending: true
  },
  {
    id: 'prod-5',
    name: 'Puma Future Z 1.3 FG Football Boots',
    brand: 'Puma',
    category: 'Football Equipment',
    sportType: 'Football',
    price: 6999,
    originalPrice: 8999,
    discount: 22,
    rating: 4.8,
    reviewCount: 29,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=600',
    isTrending: true
  },
  {
    id: 'prod-6',
    name: 'Speedo Fastskin Elite Swimming Goggles',
    brand: 'Speedo',
    category: 'Swimming Gear',
    sportType: 'Swimming',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    rating: 4.6,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600',
    isTrending: false
  },
  {
    id: 'prod-7',
    name: 'NIVIA Premier Synthetic Leather Football',
    brand: 'NIVIA',
    category: 'Football Equipment',
    sportType: 'Football',
    price: 999,
    originalPrice: 1299,
    discount: 23,
    rating: 4.4,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
    isTrending: false
  },
  {
    id: 'prod-8',
    name: 'Wilson Evolution Indoor Basketball Official',
    brand: 'Wilson',
    category: 'Basketball Equipment',
    sportType: 'Basketball',
    price: 3499,
    originalPrice: 4299,
    discount: 19,
    rating: 4.9,
    reviewCount: 74,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600',
    isTrending: false
  }
];

// BANGALORE SPORTS VENUES (Exclusively Bangalore)
let VENUES = [
  {
    id: 'v-1',
    name: 'Indiranagar Football Turf & Sports Arena',
    city: 'Bangalore',
    address: '100 Feet Road, Indiranagar, Bangalore 560038',
    sportTypes: ['Football'],
    pricePerHour: 1500,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800'
  },
  {
    id: 'v-2',
    name: 'Koramangala Pro Badminton Academy',
    city: 'Bangalore',
    address: '80 Feet Road, 4th Block, Koramangala, Bangalore 560034',
    sportTypes: ['Badminton'],
    pricePerHour: 600,
    rating: 4.8,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800'
  },
  {
    id: 'v-3',
    name: 'HSR Layout Floodlit Basketball Court',
    city: 'Bangalore',
    address: 'Sector 2, HSR Layout, Bangalore 560102',
    sportTypes: ['Basketball'],
    pricePerHour: 1200,
    rating: 4.7,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800'
  },
  {
    id: 'v-4',
    name: 'Jayanagar Clay Tennis Club',
    city: 'Bangalore',
    address: '3rd Block, Jayanagar, Bangalore 560011',
    sportTypes: ['Tennis'],
    pricePerHour: 900,
    rating: 4.9,
    reviewCount: 31,
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800'
  },
  {
    id: 'v-5',
    name: 'Whitefield Box Cricket Nets & Turf',
    city: 'Bangalore',
    address: 'ITPL Main Road, Whitefield, Bangalore 560066',
    sportTypes: ['Cricket', 'Football'],
    pricePerHour: 1400,
    rating: 4.8,
    reviewCount: 62,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800'
  },
  {
    id: 'v-6',
    name: 'JP Nagar Olympic Swimming & Fitness Pool',
    city: 'Bangalore',
    address: '6th Phase, JP Nagar, Bangalore 560078',
    sportTypes: ['Swimming'],
    pricePerHour: 800,
    rating: 4.8,
    reviewCount: 41,
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800'
  }
];

// 2. GLOBAL STATE PERSISTENCE
let authToken = localStorage.getItem('sportingo_token') || null;
let currentUser = JSON.parse(localStorage.getItem('sportingo_user') || 'null') || {
  name: 'Rahul Athlete',
  email: 'user@sportingo.com',
  role: 'CUSTOMER'
};
let cart = JSON.parse(localStorage.getItem('sportingo_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('sportingo_wishlist') || '[]');
let orders = JSON.parse(localStorage.getItem('sportingo_orders') || '[]');
let bookings = JSON.parse(localStorage.getItem('sportingo_bookings') || '[]');
let selectedVenueForBooking = null;
let selectedBookingSlot = '18:00';
let wizardData = { sport: 'Football', skill: 'Intermediate', minPrice: 0, maxPrice: 10000 };
let apiConnected = false;

// 3. APPLICATION INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
  // Hide splash screen after brief neon animation
  setTimeout(() => {
    const splash = document.getElementById('splashScreen');
    if (splash) splash.classList.add('fade-out');
  }, 1200);

  // Requirement: Display Login page as soon as opening http://localhost:3000
  const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
  if (hash && hash !== 'auth' && hash !== 'home') {
    switchView(hash);
  } else {
    switchView('auth');
  }

  // Render frontend views
  renderSportsCategories();
  renderTrendingProducts();
  renderShopCatalog();
  renderVenues();
  renderBrands();
  updateUserUI();
  updateCartBadge();
  updateWishlistBadge();

  // Connect to Backend REST APIs
  initBackendAPIConnection();
});

// Continue to Home Page
function continueToHome() {
  switchView('home');
}


// 4. BACKEND REST API CONNECTIONS
async function initBackendAPIConnection() {
  updateApiStatusUI('checking', 'Connecting to API...');

  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (response.ok) {
      const data = await response.json();
      apiConnected = true;
      updateApiStatusUI('online', '🟢 REST APIs: Online (Port 5000)');
      
      // Load live data from Backend APIs
      loadLiveProducts();
      loadLiveFacilities();
    } else {
      throw new Error('API server returned non-200');
    }
  } catch (err) {
    apiConnected = false;
    updateApiStatusUI('offline', '🟡 Standalone Frontend Mode');
  }
}

function updateApiStatusUI(status, label) {
  const pill = document.getElementById('apiStatusPill');
  const text = document.getElementById('apiStatusLabel');
  if (!pill || !text) return;

  text.innerText = label;
  pill.className = `api-status-pill ${status}`;
}

async function loadLiveProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products?limit=50`);
    if (res.ok) {
      const data = await res.json();
      if (data.products && data.products.length > 0) {
        // Map backend products to match frontend schema
        PRODUCTS = data.products.map(p => ({
          id: p._id || p.id,
          name: p.name,
          brand: p.brand || 'Sportingo',
          category: p.category || 'Sports',
          sportType: p.sportType || 'General',
          price: p.price,
          originalPrice: p.originalPrice || Math.round(p.price * 1.25),
          discount: p.discount || 20,
          rating: p.rating || 4.8,
          reviewCount: p.reviewCount || 30,
          image: p.images && p.images[0] ? p.images[0] : 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
          isTrending: Boolean(p.isTrending)
        }));
        renderTrendingProducts();
        renderShopCatalog();
      }
    }
  } catch (e) {
    console.log('Using default local products');
  }
}

async function loadLiveFacilities() {
  try {
    const res = await fetch(`${API_BASE_URL}/facilities?city=Bangalore`);
    if (res.ok) {
      const data = await res.json();
      if (data.facilities && data.facilities.length > 0) {
        VENUES = data.facilities.map(f => ({
          id: f._id || f.id,
          name: f.name,
          city: f.city || 'Bangalore',
          address: f.address || 'Bangalore, Karnataka',
          sportTypes: f.sportTypes || ['Football'],
          pricePerHour: f.pricePerHour || 1200,
          rating: f.rating || 4.8,
          reviewCount: f.reviewCount || 25,
          image: f.images && f.images[0] ? f.images[0] : 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800'
        }));
        renderVenues();
      }
    }
  } catch (e) {
    console.log('Using default local Bangalore venues');
  }
}

// 5. VIEW NAVIGATION
function switchView(viewName) {
  const sections = document.querySelectorAll('.view-section');
  sections.forEach(sec => sec.classList.remove('active'));

  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));

  const target = document.getElementById('view' + viewName.charAt(0).toUpperCase() + viewName.slice(1));
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (viewName === 'wishlist') renderWishlist();
  if (viewName === 'orders') renderOrders();
  if (viewName === 'bookings') renderBookings();
  if (viewName === 'owner') renderOwnerDashboard();
  if (viewName === 'admin') renderAdminDashboard();
}

// 6. SHOPPING & CATALOG
function renderSportsCategories() {
  const container = document.getElementById('sportsCategoryGrid');
  if (!container) return;

  container.innerHTML = SPORTS_CATEGORIES.map(cat => `
    <div class="sport-card" onclick="filterShopBySport('${cat.name}')">
      <div class="sport-icon-box">${cat.icon}</div>
      <div class="sport-name">${cat.name}</div>
    </div>
  `).join('');
}

function filterShopBySport(sport) {
  switchView('shop');
  const filterSport = document.getElementById('filterSport');
  if (filterSport) filterSport.value = sport;
  renderShopCatalog();
}

function filterDeals() {
  switchView('shop');
  const sort = document.getElementById('sortSelect');
  if (sort) sort.value = 'price_asc';
  renderShopCatalog();
}

function renderTrendingProducts() {
  const container = document.getElementById('trendingProductsGrid');
  if (!container) return;

  const trending = PRODUCTS.filter(p => p.isTrending);
  container.innerHTML = (trending.length > 0 ? trending : PRODUCTS.slice(0, 4))
    .map(p => renderProductCardHTML(p)).join('');
}

function renderShopCatalog() {
  const container = document.getElementById('shopCatalogGrid');
  if (!container) return;

  const sportFilter = document.getElementById('filterSport')?.value || 'ALL';
  const brandFilter = document.getElementById('filterBrand')?.value || 'ALL';
  const sort = document.getElementById('sortSelect')?.value || 'newest';

  let filtered = PRODUCTS.filter(p => {
    if (sportFilter !== 'ALL' && p.sportType.toLowerCase() !== sportFilter.toLowerCase()) return false;
    if (brandFilter !== 'ALL' && p.brand.toLowerCase() !== brandFilter.toLowerCase()) return false;
    return true;
  });

  if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  container.innerHTML = filtered.length > 0 
    ? filtered.map(p => renderProductCardHTML(p)).join('')
    : `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #94A3B8;">No products found matching filters.</div>`;
  
  const countLabel = document.getElementById('shopResultsCount');
  if (countLabel) countLabel.innerText = `Showing ${filtered.length} products`;
}

function renderProductCardHTML(p) {
  const inWishlist = wishlist.includes(p.id);
  return `
    <div class="product-card">
      ${p.discount ? `<span class="discount-badge">${p.discount}% OFF</span>` : ''}
      <button class="wishlist-btn ${inWishlist ? 'active' : ''}" onclick="toggleWishlist('${p.id}')" title="Save to Wishlist">
        <i class="${inWishlist ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
      </button>
      <img src="${p.image}" alt="${p.name}" class="product-img">
      <div class="product-info">
        <span class="product-category">${p.sportType} • ${p.brand}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i> ${p.rating} <span class="review-count">(${p.reviewCount})</span>
        </div>
        <div class="product-bottom">
          <span class="product-price">₹${p.price.toLocaleString('en-IN')} <span class="original-price">₹${p.originalPrice ? p.originalPrice.toLocaleString('en-IN') : ''}</span></span>
          <button class="btn-add" onclick="addToCart('${p.id}')">
            <i class="fa-solid fa-cart-plus"></i> ADD
          </button>
        </div>
      </div>
    </div>
  `;
}

// 7. BANGALORE VENUES EXCLUSIVE BOOKING
function renderVenues() {
  const container = document.getElementById('venuesGrid');
  if (!container) return;

  const sportFilter = document.getElementById('venueSportFilter')?.value || 'ALL';

  let filtered = VENUES.filter(v => {
    if (sportFilter !== 'ALL' && !v.sportTypes.map(s => s.toLowerCase()).includes(sportFilter.toLowerCase())) return false;
    return true;
  });

  container.innerHTML = filtered.map(v => `
    <div class="venue-card">
      <img src="${v.image}" alt="${v.name}" class="venue-img">
      <div class="venue-info">
        <div>
          <span class="badge-orange" style="font-size:10px;">${v.sportTypes.join(' • ')}</span>
          <h3 class="venue-title mt-2">${v.name}</h3>
          <p class="venue-loc"><i class="fa-solid fa-location-dot"></i> ${v.address}</p>
        </div>
        <div class="product-bottom mt-4">
          <span class="venue-price">₹${v.pricePerHour}<span style="font-size:11px; font-weight:normal;">/hr</span></span>
          <button class="btn btn-neon" style="padding:8px 16px; font-size:12px;" onclick="openBookingModal('${v.id}')">
            <i class="fa-regular fa-calendar-days"></i> Book Turf
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function openBookingModal(venueId) {
  selectedVenueForBooking = VENUES.find(v => v.id === venueId);
  if (!selectedVenueForBooking) return;

  document.getElementById('bookingVenueTitle').innerText = `Reserve: ${selectedVenueForBooking.name}`;
  document.getElementById('bookingTotalPrice').innerText = `₹${selectedVenueForBooking.pricePerHour}`;

  const slots = ['06:00', '08:00', '10:00', '14:00', '16:00', '18:00', '20:00', '22:00'];
  const slotGrid = document.getElementById('slotGrid');
  slotGrid.innerHTML = slots.map(s => `
    <button type="button" class="slot-btn ${selectedBookingSlot === s ? 'selected' : ''}" onclick="selectSlot('${s}', event)">${s}</button>
  `).join('');

  document.getElementById('bookDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('bookingModal').classList.add('show');
}

function selectSlot(slot, event) {
  selectedBookingSlot = slot;
  const buttons = document.querySelectorAll('.slot-btn');
  buttons.forEach(b => b.classList.remove('selected'));
  if (event && event.target) event.target.classList.add('selected');
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('show');
}

async function confirmVenueBooking(e) {
  e.preventDefault();
  const date = document.getElementById('bookDate').value;
  const playerName = document.getElementById('bookPlayerName').value;
  const playerPhone = document.getElementById('bookPlayerPhone').value;

  const qrRef = `SPTG-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const booking = {
    id: `book-${Date.now()}`,
    venueName: selectedVenueForBooking.name,
    city: 'Bangalore',
    date,
    slot: selectedBookingSlot,
    amount: selectedVenueForBooking.pricePerHour,
    playerName,
    playerPhone,
    qrRef,
    status: 'Confirmed'
  };

  // If connected to Backend REST API, notify the server
  if (apiConnected) {
    try {
      await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
        },
        body: JSON.stringify({
          facilityId: selectedVenueForBooking.id,
          date,
          slot: selectedBookingSlot,
          playerName,
          playerPhone,
          amount: selectedVenueForBooking.pricePerHour
        })
      });
    } catch (err) {
      console.log('Booked locally:', err);
    }
  }

  bookings.unshift(booking);
  localStorage.setItem('sportingo_bookings', JSON.stringify(bookings));
  closeBookingModal();
  alert(`🎉 BANGALORE TURF BOOKING CONFIRMED!\n\n🏟️ Venue: ${booking.venueName}\n📅 Date: ${date} at ${selectedBookingSlot}\n🎟️ Digital QR Pass: ${qrRef}\n\nYour pass is now saved under "My Bookings"!`);
  switchView('bookings');
}

// 8. CART & WISHLIST MANAGEMENT
function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
  } else {
    wishlist.push(productId);
  }
  localStorage.setItem('sportingo_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  renderShopCatalog();
  renderTrendingProducts();
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistBadge');
  if (badge) badge.innerText = wishlist.length;
}

function addToCart(productId) {
  const item = cart.find(c => c.productId === productId);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  localStorage.setItem('sportingo_cart', JSON.stringify(cart));
  updateCartBadge();
  alert('🛒 Item added to your Sportingo Cart!');
}

function updateCartBadge() {
  const totalItems = cart.reduce((acc, c) => acc + c.quantity, 0);
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawerCount = document.getElementById('cartDrawerCount');
  if (cartBadge) cartBadge.innerText = totalItems;
  if (cartDrawerCount) cartDrawerCount.innerText = totalItems;
}

function toggleCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) {
    drawer.classList.toggle('open');
    if (drawer.classList.contains('open')) {
      renderCartDrawerItems();
    }
  }
}

function renderCartDrawerItems() {
  const container = document.getElementById('cartDrawerItems');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#94A3B8; margin-top:40px;">Your cart is empty.</p>`;
    document.getElementById('cartSubtotal').innerText = '₹0';
    document.getElementById('cartTotal').innerText = '₹0';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.productId);
    if (!p) return '';
    const itemTotal = p.price * item.quantity; 
    
    subtotal += itemTotal;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}">
        <div style="flex:1;">
          <h4 style="font-size:13px; font-weight:700;">${p.name}</h4>
          <p style="font-size:12px; color:#64748B;">₹${p.price.toLocaleString('en-IN')} × ${item.quantity}</p>
          <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
            <button style="padding:2px 8px; border:1px solid #CBD5E1; border-radius:4px; background:#fff;" onclick="updateItemQuantity('${p.id}', -1)">-</button>
            <span style="font-size:12px; font-weight:700;">${item.quantity}</span>
            <button style="padding:2px 8px; border:1px solid #CBD5E1; border-radius:4px; background:#fff;" onclick="updateItemQuantity('${p.id}', 1)">+</button>
            <button style="margin-left:auto; background:none; border:none; color:#EF4444; font-size:12px; cursor:pointer;" onclick="removeFromCart('${p.id}')"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cartSubtotal').innerText = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('cartTotal').innerText = `₹${subtotal.toLocaleString('en-IN')}`;
}

function updateItemQuantity(productId, delta) {
  const item = cart.find(c => c.productId === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(c => c.productId !== productId);
  }
  localStorage.setItem('sportingo_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawerItems();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.productId !== productId);
  localStorage.setItem('sportingo_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawerItems();
}

async function checkoutCart() {
  if (cart.length === 0) {
    alert('Your cart is empty! Add gear before checkout.');
    return;
  }

  let total = 0;
  const items = cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.productId);
    const price = p ? p.price : 999;
    total += price * item.quantity;
    return { productId: item.productId, name: p ? p.name : 'Sports Gear', price, quantity: item.quantity };
  });

  const order = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
    itemsCount: cart.reduce((acc, c) => acc + c.quantity, 0),
    total,
    status: 'Processing',
    items
  };

  // If connected to Backend REST API, create order on server
  if (apiConnected) {
    try {
      await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
        },
        body: JSON.stringify({ items, totalAmount: total })
      });
    } catch (e) {
      console.log('Order saved locally');
    }
  }

  orders.unshift(order);
  localStorage.setItem('sportingo_orders', JSON.stringify(orders));
  cart = [];
  localStorage.setItem('sportingo_cart', JSON.stringify(cart));
  updateCartBadge();
  toggleCartDrawer();
  alert(`🎉 ORDER PLACED SUCCESSFULLY!\n\nOrder ID: #${order.id}\nTotal Paid: ₹${total.toLocaleString('en-IN')}\nDelivery: Express Sports Delivery (Free)`);
  switchView('orders');
}

// 9. AI FIND YOUR GEAR WIZARD
function openGearWizard() {
  document.getElementById('wizardStep1').style.display = 'block';
  document.getElementById('wizardStep2').style.display = 'none';
  document.getElementById('wizardStep3').style.display = 'none';
  document.getElementById('wizardResults').style.display = 'none';

  const sportsContainer = document.getElementById('wizardSportsOptions');
  sportsContainer.innerHTML = SPORTS_CATEGORIES.map(s => `
    <button type="button" class="sport-card ${wizardData.sport === s.name ? 'active' : ''}" onclick="setWizardSport('${s.name}')">
      <div style="font-size:24px;">${s.icon}</div>
      <div class="sport-name">${s.name}</div>
    </button>
  `).join('');

  document.getElementById('gearWizardModal').classList.add('show');
}

function closeGearWizard() {
  document.getElementById('gearWizardModal').classList.remove('show');
}

function setWizardSport(sport) {
  wizardData.sport = sport;
  openGearWizard();
}

function wizardNextStep(step) {
  document.getElementById('wizardStep1').style.display = step === 1 ? 'block' : 'none';
  document.getElementById('wizardStep2').style.display = step === 2 ? 'block' : 'none';
  document.getElementById('wizardStep3').style.display = step === 3 ? 'block' : 'none';
}

function setWizardSkill(skill) {
  wizardData.skill = skill;
  const buttons = document.querySelectorAll('#wizardStep2 .wizard-opt-btn');
  buttons.forEach(b => b.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');
}

function setWizardBudget(min, max) {
  wizardData.minPrice = min;
  wizardData.maxPrice = max;
  const buttons = document.querySelectorAll('#wizardStep3 .wizard-opt-btn');
  buttons.forEach(b => b.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');
}

function generateWizardRecommendations() {
  document.getElementById('wizardStep3').style.display = 'none';
  document.getElementById('wizardResults').style.display = 'block';

  const recs = PRODUCTS.filter(p => p.sportType.toLowerCase() === wizardData.sport.toLowerCase());
  const container = document.getElementById('wizardResultsGrid');
  container.innerHTML = (recs.length > 0 ? recs : PRODUCTS.slice(0, 3)).map(p => renderProductCardHTML(p)).join('');
}

// 10. ORDERS, BOOKINGS & WISHLIST VIEWS
function renderOrders() {
  const container = document.getElementById('myOrdersList');
  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#64748B; padding:40px;">No orders placed yet. Shop our sports catalog!</p>`;
    return;
  }
  container.innerHTML = orders.map(o => `
    <div style="background:#fff; border:1px solid #E2E8F0; padding:20px; border-radius:16px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; font-weight:700;">
        <span>Order #${o.id}</span>
        <span style="color:#10B981;"><i class="fa-solid fa-circle-check"></i> ${o.status}</span>
      </div>
      <p style="font-size:12px; color:#64748B; margin-top:4px;">Date: ${o.date} • ${o.itemsCount} sports item(s)</p>
      <h3 style="font-size:18px; margin-top:8px;">Total: ₹${o.total.toLocaleString('en-IN')}</h3>
    </div>
  `).join('');
}

function renderBookings() {
  const container = document.getElementById('myBookingsList');
  if (!container) return;

  if (bookings.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#64748B; padding:40px;">No active venue bookings. Explore Bangalore turfs!</p>`;
    return;
  }
  container.innerHTML = bookings.map(b => `
    <div style="background:#fff; border:1px solid #E2E8F0; padding:20px; border-radius:16px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; font-weight:700;">
        <h3>${b.venueName} (Bangalore)</h3>
        <span style="color:#10B981;"><i class="fa-solid fa-shield-halved"></i> ${b.status}</span>
      </div>
      <p style="font-size:12px; color:#64748B; margin-top:4px;">📅 ${b.date} • ⏰ ${b.slot}</p>
      <div style="background:#F8FAFC; border:1px dashed #CBD5E1; padding:8px 12px; border-radius:8px; margin-top:8px; font-family:monospace; font-size:13px; color:#0F172A;">
        <i class="fa-solid fa-qrcode"></i> QR Pass Voucher: <strong>${b.qrRef}</strong>
      </div>
      <h4 style="font-size:16px; margin-top:8px;">Amount: ₹${b.amount}</h4>
    </div>
  `).join('');
}

function renderWishlist() {
  const container = document.getElementById('wishlistGrid');
  if (!container) return;

  const items = PRODUCTS.filter(p => wishlist.includes(p.id));
  if (items.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#64748B; padding:40px; grid-column:1/-1;">Your wishlist is empty. Tap the heart icon on any gear item to save it!</p>`;
    return;
  }
  container.innerHTML = items.map(p => renderProductCardHTML(p)).join('');
}

function renderBrands() {
  const container = document.getElementById('brandsGrid');
  if (!container) return;
  const brands = ['NIKE', 'ADIDAS', 'PUMA', 'REEBOK', 'UNDER ARMOUR', 'LI-NING', 'KOOKABURRA', 'NIVIA', 'NEW BALANCE', 'SPEEDO'];
  container.innerHTML = brands.map(b => `<div class="brand-card">${b}</div>`).join('');
}

// 11. DASHBOARDS (Turf Owner & Super Admin)
function renderOwnerDashboard() {
  // Update venue owner metrics dynamically
  const revenueTotal = bookings.reduce((sum, b) => sum + Number(b.amount || 0), 18500);
  const bookingsCount = bookings.length + 14;
  const ownerSection = document.getElementById('viewOwner');
  if (ownerSection) {
    const cards = ownerSection.querySelectorAll('.metric-card h2');
    if (cards.length >= 3) {
      cards[0].innerText = VENUES.length;
      cards[1].innerText = bookingsCount;
      cards[2].innerText = `₹${revenueTotal.toLocaleString('en-IN')}`;
    }
  }
}

function renderAdminDashboard() {
  // Update admin metrics dynamically
  const adminSection = document.getElementById('viewAdmin');
  if (adminSection) {
    const cards = adminSection.querySelectorAll('.metric-card h2');
    if (cards.length >= 4) {
      cards[0].innerText = `₹${(142800 + orders.reduce((sum, o) => sum + (o.total || 0), 0)).toLocaleString('en-IN')}`;
      cards[1].innerText = '128';
      cards[2].innerText = 42 + orders.length;
      cards[3].innerText = 35 + bookings.length;
    }
  }
}

// 12. USER AUTHENTICATION & ROLE MANAGEMENT
function toggleUserDropdown() {
  const dropdown = document.getElementById('userDropdown');
  if (dropdown) dropdown.classList.toggle('show');
}

function updateUserUI() {
  const userNameLabel = document.getElementById('userNameLabel');
  const dropdownName = document.getElementById('dropdownName');
  const dropdownRole = document.getElementById('dropdownRole');
  const ownerLink = document.getElementById('ownerLink');
  const adminLink = document.getElementById('adminLink');
  const authActionBtn = document.getElementById('authActionBtn');

  if (!currentUser || currentUser.role === 'GUEST') {
    if (userNameLabel) userNameLabel.innerText = 'Account';
    if (dropdownName) dropdownName.innerText = 'Guest User';
    if (dropdownRole) dropdownRole.innerText = 'NOT LOGGED IN';
    if (ownerLink) ownerLink.style.display = 'none';
    if (adminLink) adminLink.style.display = 'none';
    if (authActionBtn) {
      authActionBtn.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> Log In / Register`;
      authActionBtn.onclick = () => { toggleUserDropdown(); switchView('auth'); };
    }
  } else {
    const firstName = currentUser.name ? currentUser.name.split(' ')[0] : 'User';
    if (userNameLabel) userNameLabel.innerText = firstName;
    if (dropdownName) dropdownName.innerText = currentUser.name;
    if (dropdownRole) dropdownRole.innerText = currentUser.role;

    if (ownerLink) ownerLink.style.display = (currentUser.role === 'FACILITY_OWNER' || currentUser.role === 'ADMIN') ? 'block' : 'none';
    if (adminLink) adminLink.style.display = currentUser.role === 'ADMIN' ? 'block' : 'none';
    if (authActionBtn) {
      authActionBtn.innerHTML = `<i class="fa-solid fa-right-from-bracket"></i> Sign Out (${firstName})`;
      authActionBtn.onclick = () => logout();
    }
  }
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const demoAuthTab = document.getElementById('demoAuthTab');

  const tabBtnLogin = document.getElementById('tabBtnLogin');
  const tabBtnRegister = document.getElementById('tabBtnRegister');
  const tabBtnDemo = document.getElementById('tabBtnDemo');

  if (loginForm) loginForm.style.display = tab === 'login' ? 'flex' : 'none';
  if (registerForm) registerForm.style.display = tab === 'register' ? 'flex' : 'none';
  if (demoAuthTab) demoAuthTab.style.display = tab === 'demo' ? 'block' : 'none';

  if (tabBtnLogin) tabBtnLogin.classList.toggle('active', tab === 'login');
  if (tabBtnRegister) tabBtnRegister.classList.toggle('active', tab === 'register');
  if (tabBtnDemo) tabBtnDemo.classList.toggle('active', tab === 'demo');
}

function openAuthModal(tab = 'login') {
  switchView('auth');
  switchAuthTab(tab);
}

function closeAuthModal() {
  const authModal = document.getElementById('authModal');
  if (authModal) authModal.classList.remove('show');
}

function selectRoleChip(chipElement) {
  const chips = document.querySelectorAll('.role-chip');
  chips.forEach(c => c.classList.remove('active'));
  chipElement.classList.add('active');
  const radio = chipElement.querySelector('input[type="radio"]');
  if (radio) radio.checked = true;
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  } else {
    input.type = 'password';
    btn.innerHTML = '<i class="fa-regular fa-eye"></i>';
  }
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const alertBox = document.getElementById('loginAlert');

  if (!email || !password) {
    showAuthAlert(alertBox, 'Please enter email and password.', 'error');
    return;
  }

  // 1. Attempt Backend API Login
  if (apiConnected) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (res.ok && data.token) {
        saveAuthSession(data.token, data.user);
        showAuthAlert(alertBox, `Welcome back, ${data.user.name}! (Authenticated via REST API)`, 'success');
        setTimeout(() => redirectAfterAuth(data.user.role), 700);
        return;
      }
    } catch (err) {
      console.log('API login fallback triggered');
    }
  }

  // 2. Instant Local Fallback
  fallbackLocalLogin(email, password, alertBox);
}

function fallbackLocalLogin(email, password, alertBox) {
  let matchedUser = null;
  if (email.toLowerCase().includes('admin')) {
    matchedUser = { id: 'u-admin', name: 'Sportingo Admin', email, role: 'ADMIN' };
  } else if (email.toLowerCase().includes('owner')) {
    matchedUser = { id: 'u-owner', name: 'Rajesh Turf Owner', email, role: 'FACILITY_OWNER' };
  } else {
    matchedUser = { id: 'u-customer', name: email.split('@')[0] || 'Rahul Athlete', email, role: 'CUSTOMER' };
  }

  saveAuthSession('demo-jwt-token-2026', matchedUser);
  showAuthAlert(alertBox, `Signed in as ${matchedUser.name} (${matchedUser.role})`, 'success');
  setTimeout(() => redirectAfterAuth(matchedUser.role), 700);
}

async function handleRegisterSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value.trim();

  const roleRadio = document.querySelector('input[name="regRole"]:checked');
  const role = roleRadio ? roleRadio.value : 'CUSTOMER';
  const alertBox = document.getElementById('registerAlert');

  if (!name || !email || !password) {
    showAuthAlert(alertBox, 'Name, email, and password are required.', 'error');
    return;
  }

  // Attempt Backend API Registration
  if (apiConnected) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password, role })
      });

      const data = await res.json();
      if (res.ok && data.token) {
        saveAuthSession(data.token, data.user);
        showAuthAlert(alertBox, `Account created successfully via API! Welcome, ${data.user.name}`, 'success');
        setTimeout(() => redirectAfterAuth(data.user.role), 700);
        return;
      }
    } catch (err) {
      console.log('API register fallback');
    }
  }

  // Local Registration Fallback
  const newUser = { id: 'u-' + Date.now(), name, email, phone, role };
  saveAuthSession('demo-jwt-token-' + Date.now(), newUser);
  showAuthAlert(alertBox, `Registered successfully! Welcome, ${name}`, 'success');
  setTimeout(() => redirectAfterAuth(newUser.role), 700);
}

function quickDemoLogin(role) {
  let demoUser = {
    id: 'demo-1',
    name: 'Rahul Athlete',
    email: 'user@sportingo.com',
    role: 'CUSTOMER'
  };

  if (role === 'FACILITY_OWNER') {
    demoUser = { id: 'demo-2', name: 'Rajesh Turf Owner', email: 'owner@sportingo.com', role: 'FACILITY_OWNER' };
  } else if (role === 'ADMIN') {
    demoUser = { id: 'demo-3', name: 'Super Admin', email: 'admin@sportingo.com', role: 'ADMIN' };
  }

  saveAuthSession('demo-token-' + role.toLowerCase(), demoUser);
  closeAuthModal();
  updateUserUI();

  if (role === 'FACILITY_OWNER') switchView('owner');
  else if (role === 'ADMIN') switchView('admin');
  else switchView('home');

  alert(`⚡ Quick Demo Login Success!\n\nUser: ${demoUser.name}\nRole: ${demoUser.role}\nAccess unlocked for ${demoUser.role === 'CUSTOMER' ? 'Shopping & Bangalore Turfs' : demoUser.role + ' Panel'}!`);
}

function saveAuthSession(token, user) {
  authToken = token;
  currentUser = user;
  localStorage.setItem('sportingo_token', token);
  localStorage.setItem('sportingo_user', JSON.stringify(user));
  updateUserUI();
}

function logout() {
  authToken = null;
  currentUser = { name: 'Guest User', email: '', role: 'GUEST' };
  localStorage.removeItem('sportingo_token');
  localStorage.removeItem('sportingo_user');
  updateUserUI();
  toggleUserDropdown();
  switchView('home');
  alert('You have logged out successfully.');
}

function redirectAfterAuth(role) {
  closeAuthModal();
  if (role === 'FACILITY_OWNER') switchView('owner');
  else if (role === 'ADMIN') switchView('admin');
  else switchView('home');
}

function handleForgotPassword(event) {
  if (event) event.preventDefault();
  const email = prompt('Enter your registered email address to receive password reset instructions:', 'user@sportingo.com');
  if (email) {
    alert(`✉️ Password reset instructions sent to: ${email}`);
  }
}

function showAuthAlert(box, message, type) {
  if (!box) return;
  box.className = `auth-alert ${type}`;
  box.innerText = message;
  box.style.display = 'block';
}

function handleGlobalSearch(event) {
  const query = event.target.value.toLowerCase().trim();
  if (event.key === 'Enter' || query.length >= 2) {
    switchView('shop');
    const container = document.getElementById('shopCatalogGrid');
    if (!container) return;

    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.brand.toLowerCase().includes(query) || 
      p.sportType.toLowerCase().includes(query)
    );

    container.innerHTML = matches.length > 0 
      ? matches.map(p => renderProductCardHTML(p)).join('')
      : `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #94A3B8;">No products found for "${query}". Try "Nike", "Football", or "Cricket".</div>`;

    const countLabel = document.getElementById('shopResultsCount');
    if (countLabel) countLabel.innerText = `Showing ${matches.length} products for "${query}"`;
  }
}

function showApiEndpointsModal() {
  const endpoints = [
    'GET  /api/health            — API Status & Health Check',
    'POST /api/auth/login        — User & Owner Authentication',
    'POST /api/auth/register     — Account Registration',
    'GET  /api/products          — Sports Gear & Catalog Items',
    'GET  /api/facilities        — Bangalore Sports Facilities & Turfs',
    'POST /api/bookings          — Create Turf Slot Booking',
    'POST /api/orders            — Create E-Commerce Gear Order',
    'GET  /api/admin/metrics     — Super Admin Analytics'
  ];
  alert(`📡 SPORTINGO BACKEND REST API ENDPOINTS:\n\n${endpoints.join('\n')}\n\nServer Base: ${API_BASE_URL}\nStatus: ${apiConnected ? '🟢 ONLINE' : '🟡 STANDALONE'}`);
}
