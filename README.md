# MoneyFlow

Веб-приложение на React + TypeScript для учета доходов и расходов.

## Что уже есть

- локальный режим без Firebase через `localStorage`
- готовая структура для подключения Google входа через Firebase Authentication
- готовая структура для хранения записей в Firestore без собственного backend
- категории расходов: продукты, медицина, авто, дом, коммунальные, транспорт и другие
- адаптивный интерфейс для телефона
- `manifest.webmanifest` и `service worker`, чтобы сохранить сайт как веб-приложение
- структура проекта с отдельными папками под `components`, `firebase`, `hooks`, `constants`, `utils`

## Структура

```text
src/
  components/
    dashboard/
    entries/
    layout/
  constants/
  firebase/
  hooks/
  utils/
```

## Запуск

```bash
npm install
npm run dev
```

Обычно Vite поднимет адрес вроде `http://localhost:5173`.

## Как запустить через IDE

### VS Code

1. Открой папку проекта `MoneyFlow`.
2. Открой встроенный терминал: `Terminal -> New Terminal`.
3. Выполни `npm install`.
4. Выполни `npm run dev`.
5. Открой ссылку из терминала в браузере.

### WebStorm / IntelliJ IDEA

1. Открой проект `MoneyFlow`.
2. Открой вкладку `Terminal` внизу.
3. Выполни `npm install`.
4. Выполни `npm run dev`.
5. Перейди по адресу из терминала.

Если PowerShell ругается на `npm`, запускай команды как `npm.cmd install` и `npm.cmd run dev`.

## Как сейчас работает приложение

- без `.env.local` приложение работает локально и сохраняет записи в браузере
- регистрация и Google вход пока не обязательны
- когда захочешь подключить Firebase, достаточно заполнить `.env.local`

## Настройка Firebase

1. Создай проект в Firebase Console.
2. Включи `Authentication -> Google`.
3. Создай базу `Firestore Database`.
4. Скопируй `.env.example` в `.env.local`.
5. Подставь свои ключи Firebase.
6. В `Authentication -> Settings -> Authorized domains` добавь домен, на котором будет открыт сайт.
7. Для локальной разработки можешь использовать `localhost`.

Пример `Firestore Rules`:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/entries/{entryId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Готовые файлы уже добавлены в проект:

- [config.ts](C:\Users\Alexandr\Projects\MoneyFlow\src\firebase\config.ts)
- [auth.ts](C:\Users\Alexandr\Projects\MoneyFlow\src\firebase\auth.ts)
- [entries.ts](C:\Users\Alexandr\Projects\MoneyFlow\src\firebase\entries.ts)
- [firestore.rules](C:\Users\Alexandr\Projects\MoneyFlow\firestore.rules)
- [firebase.json](C:\Users\Alexandr\Projects\MoneyFlow\firebase.json)

На телефоне вход через Google теперь идёт через redirect, а на десктопе через popup.

## Сохранение как веб-приложение

После деплоя открой сайт в Chrome на телефоне и выбери `Добавить на главный экран` или `Install app`.
