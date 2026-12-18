import { products } from './data.js';
import { addButton } from './cart.js';
import { cover, element, formatPrice, link } from './ui.js';

export function initProduct() {
  const detail = document.querySelector('#product-detail');
  if (!detail) return;
  const slug = new URLSearchParams(location.search).get('game');
  const product = slug === null ? products[0] : products.find(item => item.slug === slug);
  if (!product) {
    detail.append(element('h1', 'Товар не найден'), link('К каталогу', 'catalog.html', 'button', 'button--primary'));
    return;
  }

  document.title = `${product.title} — GameVault`;
  const media = element('div', '', 'product-detail__image');
  media.append(cover(product, true));
  const copy = element('div', '', 'product-detail__copy');
  const specs = element('dl', '', 'game-specs');
  for (const [label, value] of [['Выпуск', product.year], ['Возраст', product.rating], ['Разработчик', 'Remedy Entertainment']]) {
    specs.append(element('dt', label), element('dd', value));
  }
  const actions = element('div', '', 'product-detail__actions');
  const status = element('p', '', 'shop-status');
  status.setAttribute('role', 'status');
  if (product.isAvailable) {
    actions.append(
      addButton(product, status),
      link('Оформить заявку', `order.html?game=${product.slug}`, 'button', 'button--primary')
    );
  }
  actions.append(link('К каталогу', 'catalog.html', 'button', 'button--ghost'));
  copy.append(
    element('p', product.category, 'eyebrow'),
    element('h1', product.title),
    element('p', product.description, 'product-detail__lead'),
    specs,
    element('p', product.isAvailable ? 'В наличии' : 'Ожидается', 'stock'),
    element('p', formatPrice(product.price), 'product-detail__price'),
    actions,
    status
  );
  detail.append(media, copy);
}
