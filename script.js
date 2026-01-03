/* =========================
   Smooth Scroll Navigation
   ========================= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

/* =========================
   Scroll Reveal Animations
   ========================= */
const revealElements = document.querySelectorAll(
  '.hero-content, .about-text, .about-image, .service-card, .process-text, .process figure'
);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* =========================
   Header Scroll Effect
   ========================= */
const header = document.querySelector('.header');

let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  if (window.scrollY > lastScrollY && window.scrollY > 100) {
    header.classList.add('header-hidden');
  } else {
    header.classList.remove('header-hidden');
  }

  lastScrollY = window.scrollY;
});
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const paypalForm = document.getElementById("paypal-form");

  list.innerHTML = "";
  totalEl.textContent = "0";

  // Remove old PayPal item inputs
  [...paypalForm.querySelectorAll(".paypal-item")]
    .forEach(el => el.remove());

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.textContent = `${item.name} x ${item.qty} – $${item.price * item.qty}`;
    list.appendChild(li);

    // PayPal fields
    paypalForm.insertAdjacentHTML("beforeend", `
      <input type="hidden" class="paypal-item" name="item_name_${index + 1}" value="${item.name}">
      <input type="hidden" class="paypal-item" name="amount_${index + 1}" value="${item.price}">
      <input type="hidden" class="paypal-item" name="quantity_${index + 1}" value="${item.qty}">
    `);
  });

  totalEl.textContent = total.toFixed(2);
}
