/**
 * THECUTIE CAKES - Custom Bakery Interactive Engine
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. DISMISS PAGE LOADER
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 600);
  }

  // 2. INTERACTIVE SPRINKLES CANVAS
  initSprinklesCanvas();

  // 3. CONFETTI BURST SYSTEM
  window.triggerConfetti = createConfettiBurst;
  const celebrateBtn = document.getElementById('celebrate-btn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      createConfettiBurst();
    });
  }

  // 4. STICKY HEADER & MOBILE NAV
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    // Rotate cake showcase slightly on scroll
    rotateHeroCake();
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // 5. HERO ROTATING CAKE SCROLL EFFECT
  function rotateHeroCake() {
    const heroCake = document.getElementById('hero-cake');
    if (!heroCake) return;
    const scrollVal = window.scrollY;
    const rotation = (scrollVal * 0.08) % 360;
    heroCake.style.transform = `perspective(1000px) rotateY(${rotation}deg) rotateX(${Math.sin(scrollVal * 0.005) * 5}deg)`;
  }

  // 6. CELEBRATE CATEGORY SELECTOR
  const celebrateCards = document.querySelectorAll('.celebrate-card');
  const celebrateImg = document.getElementById('celebrate-img');
  const celebrateTitle = document.getElementById('celebrate-title');
  const celebrateDesc = document.getElementById('celebrate-desc');
  const celebrateBadge = document.getElementById('celebrate-badge');

  const celebrationData = {
    birthdays: {
      title: "Milestone Birthday Showstoppers",
      badge: "Popular Choice",
      desc: "Our signature birthday cakes are designed to steal the party spotlight. Filled with homemade vanilla bean whip, raspberry compote, and frosted in silky pastel buttercream with custom toppers.",
      img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
    },
    weddings: {
      title: "Grand Luxe Wedding Masterpieces",
      badge: "Romantic & Elegant",
      desc: "Elegantly layered multi-tier cakes handcrafted with fresh orchids, wafer paper accents, 24k gold leafing, and delicate vintage Lambeth border piping.",
      img: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80"
    },
    babyshowers: {
      title: "Sweet Pastel Baby Shower Dreams",
      badge: "Aesthetic & Tender",
      desc: "Soft clouds, cute hand-sculpted teddy bears, gender reveal surprise centers, and light cream cheese frosting loved by all guests.",
      img: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80"
    },
    anniversaries: {
      title: "Sophisticated Anniversary Tiers",
      badge: "Timeless & Decadent",
      desc: "Champagne velvet sponges, dark Belgian chocolate ganache drips, and romantic fresh floral crowns celebrating true love stories.",
      img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=800&q=80"
    }
  };

  celebrateCards.forEach(card => {
    card.addEventListener('click', () => {
      celebrateCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const eventKey = card.getAttribute('data-event');
      if (celebrationData[eventKey]) {
        const info = celebrationData[eventKey];
        celebrateTitle.textContent = info.title;
        celebrateBadge.textContent = info.badge;
        celebrateDesc.textContent = info.desc;
        celebrateImg.src = info.img;
      }
    });
  });

  // 7. SIGNATURE CREATIONS GALLERY FILTERING
  const filterBtns = document.querySelectorAll('.filter-btn');
  const creationCards = document.querySelectorAll('.creation-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      creationCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || filter === cat) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; }, 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // 8. QUICK PREVIEW MODAL
  const modalBackdrop = document.getElementById('preview-modal');
  const modalBody = document.getElementById('modal-body');
  const closeModal = document.getElementById('close-modal');

  const cakeDetails = {
    'cake-1': {
      title: "The Pastel Dreamscape",
      price: "$95.00",
      img: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=700&q=80",
      desc: "A dreamy multi-layered vanilla sponge soaked in strawberry elixir, topped with house-made french macarons, gold leaf, and hand-piped pastel rosettes.",
      serves: "12 - 15 Guests"
    },
    'cake-2': {
      title: "Botanical Romance",
      price: "$280.00",
      img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=700&q=80",
      desc: "Our most requested 3-tier grand wedding cake. Featuring champagne velvet sponge, tart lemon curd, and decorated with fresh local Houston peonies.",
      serves: "40 - 50 Guests"
    },
    'cake-3': {
      title: "Velvet Chocolate Euphoria",
      price: "$110.00",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
      desc: "Rich 70% Valrhona Belgian chocolate fudge layers with sea salt caramel drip, chocolate macarons, and edible 24k gold flakes.",
      serves: "15 - 18 Guests"
    },
    'cake-4': {
      title: "Lambeth Vintage Heart",
      price: "$85.00",
      img: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=700&q=80",
      desc: "Classic coquette heart-shaped red velvet cake with organic cream cheese frosting and intricate hand-piped ruffle borders.",
      serves: "10 - 12 Guests"
    },
    'cake-5': {
      title: "Blossom Cupcake Tower",
      price: "$48.00 / Dozen",
      img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=700&q=80",
      desc: "A dozen decadent gourmet cupcakes decorated like delicate blooming flowers in pistachio rose, vanilla berry, and dulce de leche.",
      serves: "12 Cupcakes"
    },
    'cake-6': {
      title: "Confetti Celebration Explosion",
      price: "$90.00",
      img: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=700&q=80",
      desc: "Funfetti cake loaded with colorful sprinkles inside, fluffy marshmallow buttercream frosting, and a mini sparkler candle included!",
      serves: "12 - 16 Guests"
    }
  };

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cakeId = btn.getAttribute('data-id');
      const item = cakeDetails[cakeId];
      if (item && modalBackdrop && modalBody) {
        modalBody.innerHTML = `
          <div style="grid-column: span 1;">
            <img src="${item.img}" alt="${item.title}" style="width:100%; height:280px; object-fit:cover; border-radius:16px;">
          </div>
          <div>
            <span style="color:var(--soft-coral); font-weight:700; font-size:0.85rem;">HOUSTON ARTISAN BAKE</span>
            <h2 style="font-family:var(--font-display); margin:8px 0; font-size:1.6rem;">${item.title}</h2>
            <p style="font-size:1.3rem; font-weight:700; color:var(--text-main); margin-bottom:12px;">${item.price}</p>
            <p style="color:var(--text-muted); margin-bottom:16px; font-size:0.92rem;">${item.desc}</p>
            <p style="font-size:0.88rem; font-weight:600; margin-bottom:20px;">Portion: ${item.serves}</p>
            <button class="btn btn-primary" onclick="openBuilderWith('${item.title}')">Customize & Order Now ✨</button>
          </div>
        `;
        modalBackdrop.classList.add('open');
      }
    });
  });

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
    });
  }

  // 9. BEFORE & AFTER INTERACTIVE SLIDER
  initBeforeAfterSlider();

  // 10. INTERACTIVE CUSTOM CAKE BUILDER & ESTIMATOR
  initCakeBuilder();

  // 11. FAQ ACCORDION
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Set default event date to tomorrow
  const dateInput = document.getElementById('event-date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }
});

/* ==========================================================================
   ANIMATED SPRINKLES CANVAS
   ========================================================================== */
function initSprinklesCanvas() {
  const canvas = document.getElementById('sprinkles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = ['#FFD1DC', '#FFD8BE', '#E8D7F5', '#D0F0FD', '#D1F2D9', '#F4C430', '#FF8B94'];
  const sprinkles = [];

  for (let i = 0; i < 45; i++) {
    sprinkles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 0.6 + 0.2,
      speedX: Math.sin(Math.random() * Math.PI) * 0.3,
      angle: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.02
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    sprinkles.forEach(s => {
      s.y += s.speedY;
      s.x += Math.sin(s.y * 0.01) * 0.4;
      s.angle += s.spinSpeed;

      if (s.y > height + 20) {
        s.y = -20;
        s.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.fillStyle = s.color;

      // Draw pill-shaped sprinkle
      ctx.beginPath();
      ctx.roundRect(-s.size / 2, -3, s.size, 6, 3);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   CONFETTI EXPLOSION GENERATOR
   ========================================================================== */
function createConfettiBurst() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#FF6B6B', '#FFD8BE', '#D4A5FF', '#A0E4FF', '#A3E4D7', '#F4C430'];
  const particles = [];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 100,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.7) * 18,
      size: Math.random() * 10 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      gravity: 0.35,
      opacity: 1
    });
  }

  let startTime = Date.now();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.012;

      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    });

    if (alive && Date.now() - startTime < 3000) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

/* ==========================================================================
   BEFORE & AFTER INTERACTIVE COMPARISON SLIDER
   ========================================================================== */
function initBeforeAfterSlider() {
  const box = document.getElementById('before-after-box');
  const imgAfter = document.getElementById('img-after');
  const handle = document.getElementById('slider-handle');

  if (!box || !imgAfter || !handle) return;

  let isDragging = false;

  function setPos(x) {
    const rect = box.getBoundingClientRect();
    let offsetX = x - rect.left;
    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;

    const percentage = (offsetX / rect.width) * 100;
    imgAfter.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  }

  handle.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  box.addEventListener('mousemove', (e) => {
    if (isDragging) setPos(e.clientX);
  });

  // Touch Support
  handle.addEventListener('touchstart', () => isDragging = true);
  window.addEventListener('touchend', () => isDragging = false);
  box.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches[0]) setPos(e.touches[0].clientX);
  });
}

/* ==========================================================================
   INTERACTIVE CAKE BUILDER & ESTIMATOR LOGIC
   ========================================================================== */
function initCakeBuilder() {
  const tierCards = document.querySelectorAll('#tier-options .option-card');
  const flavorCards = document.querySelectorAll('#flavor-options .option-card');
  const toppingBoxes = document.querySelectorAll('#topping-options input[type="checkbox"]');
  const fulfillmentSelect = document.getElementById('fulfillment');

  const summarySize = document.getElementById('summary-size');
  const summaryFlavor = document.getElementById('summary-flavor');
  const summaryAccents = document.getElementById('summary-accents');
  const summaryFulfillment = document.getElementById('summary-fulfillment');
  const summaryCakeName = document.getElementById('summary-cake-name');
  const totalPrice = document.getElementById('total-price');
  const submitBtn = document.getElementById('submit-order-btn');

  function calculatePrice() {
    let basePrice = 65;
    let selectedTierName = '1-Tier Bento';
    let selectedFlavorName = 'Strawberry Champagne Velvet';
    let toppingsTotal = 0;
    let selectedToppings = [];
    let fulfillmentFee = 0;
    let fulfillmentName = 'Bakery Pickup (Free)';

    // 1. Tiers
    tierCards.forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      if (radio && radio.checked) {
        card.classList.add('active');
        basePrice = parseFloat(card.getAttribute('data-price')) || 65;
        selectedTierName = card.getAttribute('data-tiers') || '1-Tier Bento';
      } else {
        card.classList.remove('active');
      }
    });

    // 2. Flavor
    flavorCards.forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      if (radio && radio.checked) {
        card.classList.add('active');
        selectedFlavorName = card.getAttribute('data-flavor') || 'Strawberry Champagne';
      } else {
        card.classList.remove('active');
      }
    });

    // 3. Toppings
    toppingBoxes.forEach(box => {
      if (box.checked) {
        const parent = box.closest('.checkbox-card');
        const addVal = parseFloat(parent.getAttribute('data-add')) || 0;
        const nameVal = parent.getAttribute('data-name');
        toppingsTotal += addVal;
        selectedToppings.push(nameVal);
      }
    });

    // 4. Fulfillment
    if (fulfillmentSelect) {
      const val = fulfillmentSelect.value;
      if (val === 'delivery') {
        fulfillmentFee = 25;
        fulfillmentName = 'Houston Metro Delivery (+$25)';
      } else if (val === 'express') {
        fulfillmentFee = 45;
        fulfillmentName = '24/7 Midnight Express (+$45)';
      } else {
        fulfillmentFee = 0;
        fulfillmentName = 'Bakery Pickup (Free)';
      }
    }

    const finalTotal = basePrice + toppingsTotal + fulfillmentFee;

    // Update UI elements
    if (summarySize) summarySize.textContent = selectedTierName;
    if (summaryFlavor) summaryFlavor.textContent = selectedFlavorName;
    if (summaryAccents) summaryAccents.textContent = selectedToppings.length > 0 ? selectedToppings.join(', ') : 'None';
    if (summaryFulfillment) summaryFulfillment.textContent = fulfillmentName;
    if (summaryCakeName) summaryCakeName.textContent = `${selectedTierName} - ${selectedFlavorName}`;
    if (totalPrice) totalPrice.textContent = `$${finalTotal.toFixed(2)}`;
  }

  // Bind Listeners
  tierCards.forEach(c => c.addEventListener('click', () => {
    const radio = c.querySelector('input');
    if (radio) radio.checked = true;
    calculatePrice();
  }));

  flavorCards.forEach(c => c.addEventListener('click', () => {
    const radio = c.querySelector('input');
    if (radio) radio.checked = true;
    calculatePrice();
  }));

  toppingBoxes.forEach(b => b.addEventListener('change', calculatePrice));
  if (fulfillmentSelect) fulfillmentSelect.addEventListener('change', calculatePrice);

  calculatePrice();

  // Submit Order Action
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      createConfettiBurst();
      const successModal = document.getElementById('success-modal');
      const successSummaryBox = document.getElementById('success-summary-box');
      
      if (successSummaryBox) {
        successSummaryBox.innerHTML = `
          <p><strong>Configured Cake:</strong> ${summaryCakeName ? summaryCakeName.textContent : 'Custom Cake'}</p>
          <p><strong>Flavor:</strong> ${summaryFlavor ? summaryFlavor.textContent : ''}</p>
          <p><strong>Fulfillment:</strong> ${summaryFulfillment ? summaryFulfillment.textContent : ''}</p>
          <p><strong>Estimated Total:</strong> ${totalPrice ? totalPrice.textContent : ''}</p>
        `;
      }

      if (successModal) {
        successModal.classList.add('open');
      }
    });
  }

  const closeSuccessBtn = document.getElementById('close-success-btn');
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      const successModal = document.getElementById('success-modal');
      if (successModal) successModal.classList.remove('open');
    });
  }
}

// Global helper to jump to builder with pre-selected style
window.openBuilderWith = function(styleName) {
  const modal = document.getElementById('preview-modal');
  if (modal) modal.classList.remove('open');
  
  const builderSec = document.getElementById('custom-builder');
  if (builderSec) {
    builderSec.scrollIntoView({ behavior: 'smooth' });
    const notes = document.getElementById('custom-notes');
    if (notes) {
      notes.value = `Inspiration Style: ${styleName}. `;
      notes.focus();
    }
  }
};
