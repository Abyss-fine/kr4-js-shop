import { categories, products } from './data.js';
import { addButton } from './cart.js';
import { cover, element, formatPrice, link } from './ui.js';

function renderCards(grid, items, status) {
  grid.replaceChildren();
  for (const product of items) {
    const card = element('article', '', 'product-card');
    const href = `product.html?game=${product.slug}`;
    const media = link('', href, 'product-card__media');
    media.setAttribute('aria-label', product.title);
    media.append(cover(product));
    const body = element('div', '', 'product-card__body');
    const heading = element('h3', product.title);
    const stock = element('p', product.isAvailable ? 'В наличии' : 'Ожидается', 'stock');
    const actions = element('div', '', 'product-card__bottom');
    const details = link('Подробнее', href, 'button', 'button--ghost', 'button--small');
    details.setAttribute('aria-label', `Подробнее: ${product.title}`);
    actions.append(element('strong', formatPrice(product.price)), details, addButton(product, status));
    body.append(element('p', product.category, 'eyebrow'), heading, stock, actions);
    card.append(media, body);
    grid.append(card);
  }
}

export function initCatalog() {
  const status = document.querySelector('#shop-status');
  const featured = document.querySelector('#featured-grid');
  if (featured) renderCards(featured, products.slice(0, 4), status);

  const form = document.querySelector('#catalog-filters');
  if (!form) return;
  const { search, category, sort } = form.elements;
  const grid = document.querySelector('#catalog-grid');
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#empty-state');

  for (const name of categories) category.add(new Option(name, name));

  const sorters = {
    ascending: (a, b) => a.price - b.price,
    descending: (a, b) => b.price - a.price,
    title: (a, b) => a.title.localeCompare(b.title, 'ru'),
  };

  function render() {
    const query = search.value.trim().toLocaleLowerCase('ru');
    const matches = products.filter(product =>
      product.title.toLocaleLowerCase('ru').includes(query)
      && (!category.value || product.category === category.value)
    );
    if (sort.value) matches.sort(sorters[sort.value]);
    count.textContent = `Найдено: ${matches.length}`;
    status.textContent = '';
    empty.hidden = Boolean(matches.length);
    renderCards(grid, matches, status);
  }

  search.addEventListener('input', render);
  category.addEventListener('change', render);
  sort.addEventListener('change', render);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(render));
  document.querySelector('#empty-reset').addEventListener('click', () => {
    form.reset();
    search.focus();
  });
  render();
}
