
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
const search = document.getElementById('productSearch');

let active = 'all';

function updateProducts() {
  const q = search.value.trim().toLowerCase();

  cards.forEach(card => {
    const typeOk =
      active === 'all' || card.dataset.type === active;

    const textOk =
      (card.dataset.name + ' ' + card.innerText)
      .toLowerCase()
      .includes(q);

    card.style.display = typeOk && textOk ? '' : 'none';
  });
}

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    active = btn.dataset.filter;
    updateProducts();
  });
});

search.addEventListener('input', updateProducts);

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();

  document.getElementById('formMessage').textContent =
    'این فرم در نسخه نمایشی است؛ برای دریافت پیام‌ها باید به سرویس فرم یا سامانه ایمیل متصل شود.';
});
