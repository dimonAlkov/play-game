// 1. МАССИВ КАРТОЧЕК (переносим из catalog.js)
const catalog = [
  {
    position: 1,
    name: "Плюшевый мишка",
    specs: "30 см · мягкая игрушка",
    description: "Мягкий друг для уютных вечеров",
    image: "мишка.png"
  },
  {
    position: 2,
    name: "Конструктор",
    specs: "120 деталей · для творчества",
    description: "Собираем модели и развиваем фантазию",
    image: "конструктор.jpg"
  },
  {
    position: 3,
    name: "Настольная игра",
    specs: "2–4 игрока · семейная игра",
    description: "Весёлый вечер для всей семьи",
    image: "настолка.webp"
  }
];

// 2. ФУНКЦИЯ ФИЛЬТРАЦИИ
function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// 3. НАХОДИМ ЭЛЕМЕНТЫ СТРАНИЦЫ
const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");

// 4. ФУНКЦИЯ СОЗДАНИЯ КАРТОЧЕК
function renderCatalog(items) {
  // Очищаем контейнер перед новым выводом (чтобы не дублировались)
  catalogList.replaceChildren();
  
  // Перебираем массив и создаем HTML-элементы
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card"; // Применяем ваш класс для красоты
    
    // --- НОВОЕ: картинка товара ---
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.width = 300;
    
    const title = document.createElement("h2");
    title.textContent = item.name;
    
    const specs = document.createElement("p");
    specs.textContent = item.specs;
    
    const description = document.createElement("p");
    description.textContent = item.description;
    
    // Собираем карточку и вставляем её на страницу
    // ВАЖНО: image идёт первым, чтобы картинка была над названием
    card.append(image, title, specs, description);
    catalogList.append(card);
  }
  
  // Обновляем счетчик
  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}

// 5. ПЕРВЫЙ ВЫВОД ВСЕХ КАРТОЧЕК (при загрузке страницы)
renderCatalog(catalog);

// 6. СВЯЗЫВАЕМ ПОИСК С ФИЛЬТРОМ
const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", function () {
  const found = filterByText(catalog, searchInput.value);
  renderCatalog(found); // Передаем отфильтрованные данные
});