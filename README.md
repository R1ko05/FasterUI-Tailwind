# FasterUI - Tailwind CSS Landing Page

## 📋 Описание проекта

Современный лендинг для веб-агентства, созданный с использованием HTML, CSS, JavaScript и Tailwind CSS. Проект полностью адаптивен и оптимизирован для всех устройств.

## 🚀 Технологии

- **HTML5** - семантическая разметка
- **Tailwind CSS** - утилитарный CSS-фреймворк
- **JavaScript (Vanilla)** - интерактивность
- **Lucide Icons** - современная библиотека иконок
- **Google Fonts (Inter)** - типографика

## 📁 Структура проекта

```
FasterUI-Tailwind/
│
├── index.html              # Главная страница
├── css/
│   └── style.css          # Кастомные стили и анимации
├── js/
│   └── main.js            # JavaScript функционал
├── images/
│   ├── fon/
│   │   └── Mask group.svg # Градиентный фон
│   ├── logo-placeholder.svg
│   └── team-placeholder.jpg
└── README.md              # Документация
```

## ✨ Основные функции

### 1. **Адаптивная навигация**
- Фиксированный хедер с эффектом blur
- Мобильное меню с плавными анимациями
- Активное выделение текущего раздела

### 2. **Hero секция**
- Градиентный фон с SVG
- Анимированный текст с градиентами
- Плавные переходы и эффекты

### 3. **Секция "What We do"**
- Grid-система с адаптивными карточками
- Hover-эффекты
- Интеграция иконок Lucide
- Специальная featured-карточка для Webflow

### 4. **Анимации**
- Fade-in эффекты при скролле
- Parallax для фона
- Плавные переходы между секциями
- Анимированные карточки сервисов

### 5. **Accessibility**
- Семантическая HTML-разметка
- Keyboard navigation
- Focus states для всех интерактивных элементов
- ARIA-атрибуты (где необходимо)

## 🎨 Дизайн система

### Цвета
- **Primary Blue**: #4F46E5
- **Primary Purple**: #7C3AED
- **Gray Scale**: Tailwind CSS gray palette
- **Gradients**: Pink → Purple → Blue

### Типографика
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, различные размеры
- **Body**: Regular 400, Medium 500

### Spacing
- Container: max-width с responsive padding
- Section padding: py-20 (80px)
- Card padding: p-8 (32px)

## 🛠 Установка и запуск

### Вариант 1: Открыть напрямую
```bash
# Просто откройте index.html в браузере
```

### Вариант 2: Локальный сервер (рекомендуется)
```bash
# Используя Python
python -m http.server 8000

# Используя Node.js (http-server)
npx http-server

# Используя PHP
php -S localhost:8000
```

Затем откройте `http://localhost:8000` в браузере.

## 📝 Настройка

### Замена изображений
1. Поместите логотип в `images/logo.png`
2. Добавьте фото команды в `images/team.jpg`
3. Обновите пути к изображениям в `index.html`

### Изменение цветов
Отредактируйте конфигурацию Tailwind в `index.html`:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'primary-blue': '#YOUR_COLOR',
                'primary-purple': '#YOUR_COLOR',
            }
        }
    }
}
```

### Добавление новых секций
1. Создайте новую секцию в `index.html`
2. Добавьте ссылку в навигацию
3. Стилизуйте с помощью Tailwind классов

## 🎯 Использование иконок Lucide

```html
<!-- Базовый синтаксис -->
<i data-lucide="icon-name" class="w-6 h-6"></i>

<!-- Примеры -->
<i data-lucide="zap" class="w-6 h-6"></i>
<i data-lucide="sparkles" class="w-6 h-6"></i>
<i data-lucide="star" class="w-6 h-6"></i>
```

Полный список иконок: https://lucide.dev/icons/

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Производительность

- Минимальные зависимости (только CDN)
- Оптимизированные изображения
- Lazy loading для изображений
- Debounced scroll events

## 🔧 Кастомизация

### Добавление новой карточки сервиса
```html
<div class="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition">
    <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-sm">
        <i data-lucide="your-icon" class="w-6 h-6 text-gray-700"></i>
    </div>
    <h3 class="text-xl font-bold text-gray-900 mb-4">Service Title</h3>
    <p class="text-gray-500 leading-relaxed">
        Service description text here.
    </p>
</div>
```

### Добавление новой анимации
В `css/style.css`:
```css
@keyframes yourAnimation {
    from { /* start state */ }
    to { /* end state */ }
}

.your-class {
    animation: yourAnimation 1s ease;
}
```

## 🐛 Известные проблемы

- Нет - проект протестирован и работает корректно

## 📄 Лицензия

Этот проект создан для образовательных целей.

## 👨‍💻 Автор

FasterUI Team

## 🤝 Контрибьюция

Pull requests приветствуются. Для серьезных изменений сначала откройте issue.

## 📞 Поддержка

Если у вас есть вопросы или проблемы, создайте issue в репозитории.

---

**Примечание**: Не забудьте заменить placeholder изображения на реальные перед деплоем!
