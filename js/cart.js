import { products } from './data.js';
import { button, element, formatPrice } from './ui.js';

const storageKey = 'gamevault.kr4.cart';
const promoKey = 'gamevault.kr4.promo';
const maxQuantity = 9;
let items = [];
let promo = '';

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    items = products.flatMap(product => {
      const quantity = saved.find(item => item?.id === product.id)?.quantity;
      return product.isAvailable && Number.isInteger(quantity) && quantity > 0
        ? [{ id: product.id, quantity: Math.min(quantity, maxQuantity) }]
        : [];
    });
  }
  promo = localStorage.getItem(promoKey) === 'VAULT10' ? 'VAULT10' : '';
} catch {
  // Корзина продолжает работать в памяти, если хранилище недоступно.
}

function save() {
  if (!items.length) promo = '';
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    localStorage.setItem(promoKey, promo);
  } catch {
    // Изменения уже применены к состоянию страницы.
  }
  for (const badge of document.querySelectorAll('[data-cart-count]')) {
    badge.textContent = items.reduce((count, item) => count + item.quantity, 0);
  }
}

export function cartSummary() {
  const lines = items.map(item => ({ ...item, product: products.find(product => product.id === item.id) }));
  const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  return { lines, subtotal, discount, total: subtotal - discount };
}

export function clearCart() {
  items = [];
  save();
}

export function addButton(product, status) {
  const add = button('В корзину', 'button', 'button--small');
  add.setAttribute('aria-label', `В корзину: ${product.title}`);
  add.disabled = !product.isAvailable;
  add.addEventListener('click', () => {
    const item = items.find(row => row.id === product.id);
    if (item?.quantity === maxQuantity) {
      status.textContent = `В корзине уже ${maxQuantity} копий игры «${product.title}».`;
      return;
    }
    if (item) item.quantity += 1;
    else items.push({ id: product.id, quantity: 1 });
    save();
    status.textContent = `«${product.title}» добавлена. Количество в корзине: ${item?.quantity ?? 1}.`;
  });
  return add;
}

export function initCart() {
  save();
  const rows = document.querySelector('#cart-items');
  if (!rows) return;
  const content = document.querySelector('#cart-content');
  const empty = document.querySelector('#cart-empty');
  const promoForm = document.querySelector('#promo-form');
  const promoInput = promoForm.elements.code;
  const status = document.querySelector('#promo-status');
  promoInput.value = promo;
  if (promo) status.textContent = 'Промокод применён.';

  function render() {
    const { lines, subtotal, discount, total } = cartSummary();
    content.hidden = !lines.length;
    empty.hidden = Boolean(lines.length);
    document.querySelector('#cart-subtotal').textContent = formatPrice(subtotal);
    document.querySelector('#cart-discount').textContent = formatPrice(discount);
    document.querySelector('#cart-total').textContent = formatPrice(total);
    rows.replaceChildren();

    for (const { id, quantity, product } of lines) {
      const row = element('li', '', 'cart-line');
      const name = element('strong', product.title);
      const field = element('label', 'Количество', 'field');
      const select = element('select');
      select.setAttribute('aria-label', `Количество: ${product.title}`);
      for (let value = 1; value <= maxQuantity; value += 1) {
        select.add(new Option(String(value), String(value), false, value === quantity));
      }
      const price = element('strong', formatPrice(product.price * quantity));
      const remove = button('Удалить', 'button', 'button--ghost', 'button--small');
      remove.setAttribute('aria-label', `Удалить: ${product.title}`);
      select.addEventListener('change', () => {
        items.find(item => item.id === id).quantity = Number(select.value);
        save();
        const summary = cartSummary();
        price.textContent = formatPrice(product.price * Number(select.value));
        document.querySelector('#cart-subtotal').textContent = formatPrice(summary.subtotal);
        document.querySelector('#cart-discount').textContent = formatPrice(summary.discount);
        document.querySelector('#cart-total').textContent = formatPrice(summary.total);
      });
      remove.addEventListener('click', () => {
        items = items.filter(item => item.id !== id);
        save();
        render();
        (rows.querySelector('button') ?? empty.querySelector('a')).focus();
      });
      field.append(select);
      row.append(name, field, price, remove);
      rows.append(row);
    }
  }

  promoForm.addEventListener('submit', event => {
    event.preventDefault();
    const code = promoInput.value.trim().toUpperCase();
    if (code && code !== 'VAULT10') {
      status.textContent = 'Промокод не найден.';
      return;
    }
    promo = code;
    save();
    status.textContent = promo ? 'Промокод применён. Скидка 10%.' : 'Скидка сброшена.';
    render();
  });
  render();
}
