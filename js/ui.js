const number = new Intl.NumberFormat('ru-RU');

export const formatPrice = price => `${number.format(price)} ₽`;

export function element(tag, text = '', ...classes) {
  const node = document.createElement(tag);
  node.textContent = text;
  node.classList.add(...classes);
  return node;
}

export function link(text, href, ...classes) {
  const node = element('a', text, ...classes);
  node.href = href;
  return node;
}

export function button(text, ...classes) {
  const node = element('button', text, ...classes);
  node.type = 'button';
  return node;
}

export function cover(product, detail = false) {
  const image = element('img');
  image.src = product.image ? `images/${product.image}-480.webp` : 'images/hero-abstract-tablet.webp';
  if (product.image) {
    image.srcset = `images/${product.image}-480.webp 480w, images/${product.image}-960.webp 960w`;
    image.sizes = detail ? '(max-width: 767px) 100vw, 40vw' : '(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 25vw';
  }
  image.alt = product.image ? `Иллюстрация к игре ${product.title}` : '';
  image.loading = detail ? 'eager' : 'lazy';
  return image;
}
