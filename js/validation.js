import { cartSummary, clearCart } from './cart.js';
import { products } from './data.js';
import { validateOrder } from './form-rules.js';
import { element, formatPrice } from './ui.js';

export function initOrder() {
  const form = document.querySelector('#order-form');
  if (!form) return;
  const available = products.filter(product => product.isAvailable);
  const select = form.elements.product;
  const status = document.querySelector('#order-status');
  const summary = document.querySelector('#summary-items');
  const total = document.querySelector('#summary-total');
  const fromCart = new URLSearchParams(location.search).get('from') === 'cart';
  const slug = new URLSearchParams(location.search).get('game');
  const fields = ['name', 'email', 'phone', 'product', 'comment', 'consent'];

  function populateOptions() {
    select.replaceChildren(new Option('Выберите игру', ''));
    if (cartSummary().lines.length) select.add(new Option('Все игры из корзины', 'cart'));
    for (const product of available) select.add(new Option(product.title, product.slug));
  }

  function renderSummary() {
    const product = available.find(item => item.slug === select.value);
    summary.replaceChildren();
    if (select.value === 'cart') {
      const cart = cartSummary();
      for (const item of cart.lines) summary.append(element('li', `${item.product.title} × ${item.quantity}`));
      if (cart.discount) summary.append(element('li', `Скидка: ${formatPrice(cart.discount)}`));
      total.textContent = formatPrice(cart.total);
    } else {
      summary.append(element('li', product?.title ?? 'Игра ещё не выбрана'));
      total.textContent = formatPrice(product?.price ?? 0);
    }
  }

  function showError(name, message = '') {
    const field = form.elements[name];
    document.querySelector(`#error-${name}`).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  populateOptions();
  if (fromCart && cartSummary().lines.length) select.value = 'cart';
  else if (available.some(product => product.slug === slug)) select.value = slug;
  renderSummary();

  select.addEventListener('change', renderSummary);
  for (const name of fields) {
    const field = form.elements[name];
    const eventType = field === select || field.type === 'checkbox' ? 'change' : 'input';
    field.addEventListener(eventType, () => {
      showError(name);
      status.textContent = '';
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = {
      ...Object.fromEntries(new FormData(form)),
      consent: form.elements.consent.checked,
    };
    const errors = validateOrder(values);
    for (const name of fields) showError(name, errors[name]);
    const firstError = Object.keys(errors)[0];
    if (firstError) {
      status.textContent = 'Проверьте выделенные поля.';
      form.elements[firstError].focus();
      return;
    }
    if (values.product === 'cart') clearCart();
    form.reset();
    populateOptions();
    renderSummary();
    status.textContent = 'Заявка успешно подготовлена. Данные остались в браузере.';
  });
}
