# Pet Supplies Online Shop

Современный интернет-магазин товаров для домашних животных, разработанный с использованием Next.js, React и TypeScript.

## Функциональность

- Каталог товаров с фильтрацией и поиском
- Корзина покупок
- Оформление заказов
- Интеграция с платежными системами
- Административная панель
- Аналитика продаж
- Адаптивный дизайн

## Технологии

- **Frontend Framework:** Next.js 13
- **UI Library:** React 18
- **Styling:** Styled Components & Material-UI
- **State Management:** React Context API
- **Form Handling:** Formik with Yup validation
- **API Integration:** Axios
- **Analytics:** Google Analytics, Facebook Pixel
- **Payment Processing:** Интеграция готова
- **CRM Integration:** Bitrix24

## Требования

- Node.js 14.x или выше
- npm 6.x или выше

## Установка

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/your-username/pet-supplies-shop.git
   cd pet-supplies-shop
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Создайте файл `.env.local` и добавьте необходимые переменные окружения:
   ```
   NEXT_PUBLIC_GA_ID=your-ga-id
   NEXT_PUBLIC_FB_PIXEL_ID=your-fb-pixel-id
   ```

4. Запустите проект в режиме разработки:
   ```bash
   npm run dev
   ```

5. Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Структура проекта

```
project/
├── components/          # Переиспользуемые компоненты
│   ├── common/         # Общие компоненты
│   ├── layout/         # Компоненты макета
│   └── features/       # Компоненты функционала
├── pages/              # Страницы приложения
│   ├── api/           # API-маршруты
│   ├── admin/         # Админ-панель
│   └── catalog/       # Каталог товаров
├── public/             # Статические файлы
├── styles/             # Глобальные стили
├── utils/              # Вспомогательные функции
├── services/           # Сервисы API
├── contexts/           # React контексты
└── types/             # TypeScript типы
```

## Основные страницы

- `/` - Главная страница
- `/catalog` - Каталог товаров
- `/cart` - Корзина
- `/admin` - Управление товарами
- `/admin/analytics` - Аналитика

## Интеграции

### Google Analytics
- Отслеживание поведения пользователей
- Анализ конверсий
- Отчеты по продажам

### Facebook Pixel
- Ретаргетинг
- Отслеживание конверсий
- Оптимизация рекламных кампаний

### Bitrix24
- Управление заказами
- CRM система
- Автоматизация процессов

## Разработка

### Запуск тестов
```bash
npm test
```

### Сборка для продакшена
```bash
npm run build
```

### Запуск продакшен-версии
```bash
npm start
```

## Деплой

Проект можно развернуть на любой платформе, поддерживающей Node.js. Рекомендуется использовать:

- Vercel
- Netlify
- Heroku

## Вклад в проект

1. Создайте форк проекта
2. Создайте ветку для новой функциональности
3. Внесите изменения
4. Отправьте пулл-реквест

## Лицензия

Этот проект распространяется под лицензией MIT. Подробности в файле [LICENSE](LICENSE).

## Поддержка

При возникновении проблем или вопросов, создайте issue в репозитории проекта. 