# One Wave UI

Библиотека UI-компонентов для учебного проекта «На одной волне». Проект подготовлен на React, TypeScript и Vite.

Опубликованные ресурсы:

- GitHub: https://github.com/LeraaZima/one-wave-ui
- Storybook: https://one-wave-ui.vercel.app/
- NPM: https://www.npmjs.com/package/one-wave-ui

## Запуск

```bash
npm install
npm run dev
```

## Storybook

```bash
npm run storybook
```

После запуска Storybook доступен по адресу `http://localhost:6006`.

Production-сборка Storybook:

```bash
npm run build-storybook
```

## Проверки и сборка библиотеки

```bash
npm run lint
npm run build
npm run build-storybook
npm run test:coverage
npm run test:e2e
```

`npm run build` проверяет TypeScript и собирает ESM/CJS-версии библиотеки с декларациями типов в `dist/`.

## Тесты

```bash
npm run test
```

Тесты проверяют клики и loading-состояние Button, accessible error-состояние Input, клавиатурное переключение Checkbox, раскрытие Accordion, выбор MovieCard и закрытие Modal по Escape. Playwright дополнительно проверяет 6 компонентов в 2 темах на ширинах 375, 768 и 1440 px, runtime-ошибки, overflow и visual regression.

## Компоненты

В библиотеке реализованы `Button`, `Input`, `Checkbox`, `MovieCard`, `Accordion` и `Modal`. Все компоненты имеют TypeScript props, CSS Modules, focus-visible состояния и responsive-стили. Modal дополнительно поддерживает focus trap, закрытие по Escape, блокировку фоновой прокрутки и восстановление фокуса.

В Storybook доступен toolbar для переключения светлой и тёмной тем, а страница `Design System/Overview` показывает палитру, типографику, spacing, радиусы и интерактивные примеры.

## Структура

```text
src/
├── components/
│   ├── Accordion/
│   ├── Button/
│   ├── Checkbox/
│   ├── Input/
│   ├── Modal/
│   └── MovieCard/
├── styles/
│   ├── themes.css
│   └── tokens.css
├── index.ts
└── index.css
```

Стили компонентов размещаются в CSS Modules (`*.module.css`). Дизайн-токены используют префикс `--ow-`. Темы переключаются через атрибут `data-theme="light"` или `data-theme="dark"`; также предусмотрено определение системной тёмной темы.

## Публикация NPM

Имя пакета: `one-wave-ui`. Перед публикацией нужно проверить его доступность в NPM. Пакет собирается в `dist/`, экспортирует ESM, CJS, TypeScript declarations и CSS через `one-wave-ui/styles.css`. React и React DOM подключаются как peer dependencies.

Проверка содержимого пакета без публикации:

```bash
npm pack --dry-run
```

```bash
npm login
npm publish --access public
```

Лендинг использует опубликованный пакет one-wave-ui@0.1.1.

## Демонстрационный лендинг

- Сайт: https://one-wave-landing-p3yj.vercel.app/
- GitHub: https://github.com/LeraaZima/one-wave-landing
