import { initCart } from './cart.js';
import { initCatalog } from './catalog.js';
import { initProduct } from './product.js';
import { initOrder } from './validation.js';

document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const contact = document.querySelector('#contact-form');
if (contact) {
  contact.addEventListener('submit', event => {
    event.preventDefault();
    contact.reset();
    document.querySelector('#contact-status').textContent = 'Сообщение подготовлено в демонстрационной форме.';
  });
}

initCart();
initCatalog();
initProduct();
initOrder();
