// Simple Cart Counter saved in localStorage
let cartCount = parseInt(localStorage.getItem('techhubCart')) || 0;

function updateCartUI() {
  const badges = document.querySelectorAll('.cart-count');
  badges.forEach(badge => {
    badge.textContent = cartCount;
  });
}

function addToCart(productName) {
  cartCount++;
  localStorage.setItem('techhubCart', cartCount);
  updateCartUI();
  alert(`"${productName}" has been added to your cart!`);
}

// Product Category Filtering (on products.html)
function filterProducts(category, btn) {
  const items = document.querySelectorAll('.product-item');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  items.forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Contact Form Submission Handler
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const alertBox = document.getElementById('formAlert');

      alertBox.className = 'alert alert-success mt-3';
      alertBox.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>Thank you, <strong>${name}</strong>! Your message has been received. Our team will reply within 24 hours.`;
      alertBox.classList.remove('d-none');
      contactForm.reset();
    });
  }
});