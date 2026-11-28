// === 1. ИСХОДНЫЕ ДАННЫЕ ===
const quantityText = "3";      
const unitValue = 460;         
const extraValue = 100;        

// === 2. ФУНКЦИЯ РАСЧЕТА ===
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0 || !Number.isInteger(quantity)) return "Ошибка: нужно положительное целое количество";
  return "Итого: " + ((quantity * unitAmount) + extraAmount);
}

// === 3. МАССИВ ТОВАРОВ ===
const catalog = [
  {
    position: 1,
    name: "Плюшевый мишка",
    specs: "30 см · мягкая игрушка",
    description: "Мягкий друг для уютных вечеров"
  },
  {
    position: 2,
    name: "Конструктор",
    specs: "120 деталей · для творчества",
    description: "Собираем модели и развиваем фантазию"
  },
  {
    position: 3,
    name: "Настольная игра",
    specs: "2–4 игрока · семейная игра",
    description: "Весёлый вечер для всей семьи"
  }
];

// === 4. ФУНКЦИЯ ФИЛЬТРАЦИИ ===
function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// ==========================================
// DOM и СОБЫТИЯ
// ==========================================

// 1. Находим элементы на главной странице
const status = document.querySelector("#status");
const namesList = document.querySelector("#names");
const showButton = document.querySelector("#show-names");

// 2. Выводим количество товаров
if (status) {
  status.textContent = "Товаров в каталоге: " + catalog.length;
}

// 3. Функция для вывода списка названий
function renderNames() {
  if (!namesList) return;
  
  namesList.replaceChildren(); 
  
  for (const item of catalog) {
    const line = document.createElement("li");
    line.textContent = item.name;
    namesList.append(line);
  }
}

// 4. Обработчик клика по кнопке
if (showButton) {
  showButton.addEventListener("click", renderNames);
}

// ==========================================
// ВЫВОД В КОНСОЛЬ
// ==========================================
console.log("--- 1. Проверки из прошлых пар ---");
console.log("filterByText('миш'):", filterByText(catalog, "миш").length);
console.log(getResult(quantityText, unitValue, extraValue));
console.log("DOM успешно загружен!");