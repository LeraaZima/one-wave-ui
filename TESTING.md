# One Wave UI QA report

## Scope

QA выполнен только для библиотеки `one-wave-ui`. Лендинг не создавался, пакет в NPM не публиковался.

## Виды тестирования

- TypeScript typecheck.
- Oxlint по исходникам, Storybook config и browser test config.
- Unit и interaction сценарии через Vitest, React Testing Library и user-event.
- Coverage через Vitest Coverage V8.
- Production build библиотеки.
- Production build Storybook.
- Проверка будущего NPM-пакета через `npm pack --dry-run`.
- Playwright проверки отображения, адаптивности, runtime-ошибок и visual regression.
- Accessibility setup через `@storybook/addon-a11y`.

## Анализ отчета Playwright

В исходном запуске пользователя было 36 failed. Анализированы `playwright-report`, `test-results`, `error-context.md`, screenshots и traces.

### MovieCard

Причина пустого `#storybook-root` была не в импорте, props или компоненте. В e2e использовался id `components-movie-card--default`, а фактический id в Storybook `index.json` - `components-moviecard--default`. Storybook показывал ошибку `Couldn't find story matching`.

Исправлен id в [components.spec.ts](./e2e/components.spec.ts). Добавлена отдельная проверка, которая сверяет все ids e2e с [index.json](./storybook-static/index.json).

### Button, Input и Checkbox

Traces и `error-context.md` показывали, что компоненты отображались и имели доступные роли. Исходное падение происходило на `toHaveScreenshot`, потому что для ряда комбинаций отсутствовал эталонный файл. Это не было доказательством отсутствия компонента.

В e2e добавлена явная проверка фактического содержимого: доступная кнопка Button, textbox Input и checkbox Checkbox. Проверки отображения и visual regression разделены, поэтому отсутствие snapshot больше не скрывает результаты runtime и layout проверок.

В просмотренных screenshots Accordion и Modal видимых обрезаний или явных визуальных дефектов не обнаружено.

## Исправления e2e

- Исправлен Storybook id MovieCard.
- Добавлена проверка ids через `/index.json`.
- Добавлена проверка фактического содержимого всех шести stories, а не только `#storybook-root`.
- Добавлена проверка `data-theme` для light и dark.
- Добавлена проверка JavaScript page errors и console errors.
- Добавлена проверка горизонтального overflow и переполнения видимых элементов.
- Проверки разделены на группы `[functional]`, `[visual]` и `[storybook]`.
- Для visual regression используется `toHaveScreenshot` без `updateSnapshots`.
- Перед visual screenshot тест ожидает завершения play-функции и снимает остаточный фокус с active element.
- Тайм-ауты не увеличивались.

Итоговый список содержит 73 теста: 1 проверка ids, 36 функциональных проверок и 36 visual regression проверок.

## Автоматизированные сценарии

### Button

- click;
- Enter keyboard interaction;
- disabled;
- loading;
- visual variants и sizes.

### Input

- uncontrolled typing;
- controlled value;
- label;
- helper text;
- error state;
- disabled state.

### Checkbox

- checked и unchecked;
- keyboard Space;
- indeterminate;
- disabled.

### MovieCard

- отображение title, year, genres и rating;
- selection callback;
- like callback;
- loading state;
- fallback для недоступного poster.

### Accordion

- uncontrolled open и close;
- controlled state;
- Enter и Space;
- disabled state.

### Modal

- open;
- Escape close;
- overlay close;
- focus trap;
- восстановление focus;
- блокировка body scroll.

## Фактические результаты проверок

```text
TypeScript: passed
Oxlint: passed
Vitest: 13 passed
Test files: 1 passed
Library build: passed
Storybook build: passed
Playwright test --list: passed, 73 tests listed
Playwright full run: 73 passed
Playwright stability rerun: 73 passed
NPM pack dry run: passed, 27 files included
VS Code Problems: no errors
Long and medium dash scan: no matches in project source and documentation
```

Coverage V8:

```text
Statements: 90.69% (78/86)
Branches: 80.11% (141/176)
Functions: 93.75% (15/16)
Lines: 98.5% (66/67)
```

Функциональная browser-группа после исправлений пройдена полностью: 37 из 37, включая проверку ids. Проверены все шесть компонентов, две темы и три viewport.

Visual regression-группа после согласования baseline прошла: 36 из 36. Полный прогон без `updateSnapshots` повторен два раза и оба раза завершился успешно.

## Разбор исходных 17 visual failures

| Тесты | Причина | Классификация |
| --- | --- | --- |
| Button light 375, Button dark 375, Button dark 768, Button dark 1440 | Expected содержит старое состояние загрузки со spinner, actual содержит корректную кнопку | Устаревший baseline и timing, не дефект |
| Input light 375, Input light 768, Input light 1440 | Expected содержит spinner, actual содержит label и поле с текстом | Устаревший baseline и timing, не дефект |
| Checkbox light 768, Checkbox dark 1440 | Expected содержит spinner, actual содержит доступный checkbox и label | Устаревший baseline и timing, не дефект |
| MovieCard light 375, light 768, light 1440, dark 375, dark 768, dark 1440 | Expected baseline отсутствует, actual показывает карточку фильма | Отсутствие baseline, не дефект |
| Accordion light 768, Accordion dark 768 | Expected содержит spinner, actual содержит раскрытый Accordion | Устаревший baseline и timing, не дефект |

Для доступных пар expected/actual/diff изображения были просмотрены. Actual screenshots не показывали обрезания, горизонтального overflow, пустого компонента или дефекта темизации. Реальных визуальных дефектов среди исходных 17 падений не обнаружено. После правок и согласования baseline проверены все шесть компонентов в light и dark на 375, 768 и 1440 px.

### Baselines

Согласованные baseline snapshots обновлены для всех 36 visual тестов. В список входят 17 исходных кандидатов, остальные состояния компонентов и snapshots Modal, затронутые изменением контраста Button и нормализацией фокуса.

- `button-light-375.png`
- `button-dark-375.png`
- `button-dark-768.png`
- `button-dark-1440.png`
- `input-light-375.png`
- `input-light-768.png`
- `input-light-1440.png`
- `checkbox-light-768.png`
- `checkbox-dark-1440.png`
- `movie-card-light-375.png`
- `movie-card-light-768.png`
- `movie-card-light-1440.png`
- `movie-card-dark-375.png`
- `movie-card-dark-768.png`
- `movie-card-dark-1440.png`
- `accordion-light-768.png`
- `accordion-dark-768.png`

Snapshots обновлены после согласования и проверены двумя полными прогонами без `updateSnapshots`.

## Storybook Interaction Tests и accessibility

Play-функции добавлены в stories Button, Input, Checkbox, MovieCard, Accordion и Modal. Они проверяют пользовательские сценарии непосредственно в Storybook Interactions.

Подключен `@storybook/addon-a11y`. В stories используются доступные имена, роли, focus-visible состояния и клавиатурное управление.

Для всех компонентов в Storybook index присутствуют `--docs` entries. В story meta заданы `tags: ['autodocs']`, явные `argTypes` и Controls для пользовательских props. Основные stories имеют play-функции.

## Готовность NPM-пакета

- `private: false`.
- Заданы `main`, `module`, `types` и `exports`.
- React и React DOM вынесены в peerDependencies.
- CSS доступен через `./styles.css`.
- Declaration files входят в `dist`.
- Добавлены `license: MIT` и [LICENSE](./LICENSE).
- `npm pack --dry-run` прошел без публикации.

## Команды

```bash
npm run test
npm run test:coverage
npm run lint
npm run build
npm run build-storybook
npm run test:e2e
```

Для раздельного запуска browser проверок:

```bash
npx playwright test --grep "\\[storybook\\]|\\[functional\\]"
npx playwright test --grep "\\[visual\\]"
```

Для локального просмотра Storybook:

```bash
npm run storybook
```

Затем открыть `http://localhost:6006`.

## Оставшиеся проблемы

1. Storybook build завершается успешно, но окружение может выдавать `EMFILE` для docgen worker и `EPERM` при записи глобальных настроек в пользовательскую директорию.
2. Storybook build сообщает о крупных vendor chunks. Это предупреждение производительности, не функциональная ошибка.
