/* ── Toast System ──────────────────────────────── */
function showToast(msg) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = msg;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3200);
}

/* ── Navbar Scroll ─────────────────────────────── */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ── Mobile Menu ───────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ── Scroll Reveal ─────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .product-card').forEach(el => {
  revealObserver.observe(el);
});

/* ── Testimonial Slider ────────────────────────── */
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let autoSlideTimer;

function showSlide(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  if (testimonials[index]) testimonials[index].classList.add('active');
  if (dots[index]) dots[index].classList.add('active');
  currentSlide = index;
}

function startAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    showSlide((currentSlide + 1) % testimonials.length);
  }, 5000);
}

if (dots.length > 0) {
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      startAutoSlide();
    });
  });
  startAutoSlide();
}

/* ── Newsletter Form ───────────────────────────── */
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✓ <strong>You\'re in!</strong> Welcome to the Grind.');
    newsletterForm.reset();
  });
}

/* ── Contact Form ──────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✓ <strong>Message sent!</strong> We\'ll be in touch soon.');
    contactForm.reset();
  });
}

/* ── FAQ Accordion ─────────────────────────────── */
document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  if (!question) return;
  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');
    // Close all others
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isOpen) item.classList.add('active');
  });
});

/* ── Product Filter & Render (coffee.html) ─────── */
const filterButtons = document.querySelectorAll('.filter-btn');
const productGrid = document.getElementById('product-grid');

const products = [
  { name: 'Espresso Blend',         roast: 'dark',   price: '$18.99', badge: 'Dark Roast',   img: 'https://images.unsplash.com/photo-1559056199-641a0acf74cd?auto=format&fit=crop&w=600&q=80', desc: 'Rich chocolate and caramel notes with a velvet finish.' },
  { name: 'House Blend',            roast: 'medium', price: '$16.99', badge: 'Medium Roast', img: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80', desc: 'Smooth, balanced, and approachable. A daily crowd favourite.' },
  { name: 'Single Origin Ethiopia', roast: 'light',  price: '$21.99', badge: 'Light Roast',  img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80', desc: 'Vibrant blueberry and floral notes from Yirgacheffe.' },
  { name: 'French Roast',           roast: 'dark',   price: '$19.99', badge: 'Dark Roast',   img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80', desc: 'Bold, smoky, and intense. Not for the faint of heart.' },
  { name: 'Breakfast Blend',        roast: 'medium', price: '$15.99', badge: 'Medium Roast', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80', desc: 'Bright, crisp, and lively — perfect with your morning ritual.' },
  { name: 'Decaf House',            roast: 'medium', price: '$16.99', badge: 'Decaf',        img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80', desc: 'All the flavour, none of the caffeine. Swiss water processed.' },
];

function renderProducts(filter = 'all') {
  if (!productGrid) return;
  const filtered = filter === 'all' ? products : products.filter(p => p.roast === filter);

  productGrid.innerHTML = filtered.map((p, i) => `
    <div class="product-card reveal" style="transition-delay:${i * .08}s">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-body">
        <span class="card-roast-badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
      </div>
      <div class="card-footer">
        <span class="price">${p.price}</span>
        <button class="btn-small" onclick="showToast('✓ <strong>${p.name}</strong> added to cart')">Add to Cart</button>
      </div>
    </div>
  `).join('');

  // Re-observe new cards
  productGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

if (filterButtons.length > 0) {
  renderProducts('all');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
}

/* ── Flavor Quiz ───────────────────────────────── */
const quizSubmit = document.getElementById('quiz-submit');
if (quizSubmit) {
  quizSubmit.addEventListener('click', () => {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const resultDiv = document.getElementById('quiz-result');
    if (!q1 || !q2) {
      showToast('⚠ Please answer both questions first.');
      return;
    }
    const map = {
      'black-chocolate':  { name: 'Espresso Blend',         note: 'Bold dark roast, rich chocolate finish.' },
      'black-fruity':     { name: 'Single Origin Ethiopia',  note: 'Light roast bursting with blueberry and florals.' },
      'black-earthy':     { name: 'French Roast',            note: 'Deeply smoky and intensely earthy.' },
      'milk-chocolate':   { name: 'House Blend',             note: 'Smooth medium roast — perfect with milk.' },
      'milk-fruity':      { name: 'Breakfast Blend',         note: 'Bright and crisp, lovely with a splash of cream.' },
      'milk-earthy':      { name: 'House Blend',             note: 'Balanced and comforting with milk.' },
      'sweet-chocolate':  { name: 'Breakfast Blend',         note: 'Naturally sweet medium, great as a latte base.' },
      'sweet-fruity':     { name: 'Single Origin Ethiopia',  note: 'Fruit-forward and naturally sweet — no sugar needed.' },
      'sweet-earthy':     { name: 'Decaf House',             note: 'Mellow and warm — savour it any time of day.' },
    };
    const key = `${q1.value}-${q2.value}`;
    const rec = map[key] || { name: 'House Blend', note: 'A crowd favourite for every palate.' };
    resultDiv.innerHTML = `Your roast: <strong>${rec.name}</strong> — ${rec.note}`;
    resultDiv.classList.add('visible');
  });
}
