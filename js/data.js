export const products = [
  { id: 1, slug: 'control', title: 'Control Ultimate Edition', category: 'Экшен', price: 1499, isAvailable: true, image: 'control', year: '2019', rating: '16+', description: 'Исследуйте Старейший дом, используйте сверхъестественные способности и раскрывайте тайны Федерального бюро контроля.' },
  { id: 2, slug: 'alan-wake', title: 'Alan Wake 2', category: 'Хоррор', price: 2499, isAvailable: true, image: 'alan-wake', year: '2023', rating: '18+', description: 'Две переплетённые истории ведут через тёмные леса Брайт-Фоллс и загадочное Тёмное место.' },
  { id: 3, slug: 'resonant', title: 'CONTROL Resonant', category: 'Экшен-RPG', price: 3499, isAvailable: false, image: 'resonant', year: 'Анонс', rating: '—', description: 'Вернитесь во вселенную CONTROL и исследуйте мир, где привычные правила реальности больше не действуют.' },
  { id: 4, slug: 'max-payne', title: 'Max Payne', category: 'Шутер', price: 499, isAvailable: true, image: 'max-payne', year: '2001', rating: '18+', description: 'Нуарная история полицейского в заснеженном Нью-Йорке с фирменным замедлением времени.' },
  { id: 5, slug: 'alan-wake-remastered', title: 'Alan Wake Remastered', category: 'Хоррор', price: 1299, isAvailable: true, image: null, year: '2021', rating: '16+', description: 'Писатель ищет пропавшую жену и обнаруживает, что события его рукописи оживают в лесах Брайт-Фоллс.' },
  { id: 6, slug: 'quantum-break', title: 'Quantum Break', category: 'Экшен', price: 1199, isAvailable: true, image: null, year: '2016', rating: '16+', description: 'Эксперимент разрушает ход времени. Джек Джойс учится управлять временными разломами, чтобы остановить катастрофу.' },
  { id: 7, slug: 'max-payne-2', title: 'Max Payne 2', category: 'Шутер', price: 599, isAvailable: true, image: null, year: '2003', rating: '18+', description: 'Макс Пэйн возвращается к работе детектива. Новое расследование снова сводит его с Моной Сакс.' },
  { id: 8, slug: 'alan-wake-american-nightmare', title: "Alan Wake’s American Nightmare", category: 'Хоррор', price: 399, isAvailable: true, image: null, year: '2012', rating: '16+', description: 'Алан Уэйк оказывается в ночной Аризоне и пытается разорвать цикл событий, управляемый его двойником.' },
];

export const categories = [...new Set(products.map(product => product.category))];
