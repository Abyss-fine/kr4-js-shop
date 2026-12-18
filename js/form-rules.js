export function validateOrder(values) {
  const errors = {};
  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (values.name.trim().length < 2) errors.name = 'Введите имя из двух или более символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Введите телефон с 10–15 цифрами.';
  }
  if (!values.product) errors.product = 'Выберите игру или всю корзину.';
  if (values.comment.length > 300) errors.comment = 'Сократите комментарий до 300 символов.';
  if (!values.consent) errors.consent = 'Подтвердите согласие для оформления заявки.';
  return errors;
}
