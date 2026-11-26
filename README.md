# pet-project

Стартовый шаблон на React 19 + TypeScript + Vite.

### Сборка и окружение

- **Vite** + `@vitejs/plugin-react`.
- **TypeScript** в strict-режиме.
- Алиасы путей берутся из `tsconfig` (`resolve.tsconfigPaths`)

- Поддерживаемые браузеры описаны в `.browserslistrc`. Из этого же списка собирается `build.target`.

### Оптимизация в production

- Минификация с удалением `console.*`.
- Весь код из `node_modules` выносится в отдельный чанк `vendor`, чтобы он лучше кешировался
- Картинки сжимаются при сборке.

### Полифилы

Через `@vitejs/plugin-legacy`. Отдельные legacy-бандлы не собираются. плагин просто добавляет нужные полифилы из `core-js` под браузеры из списка

### Иконки

SVG подключаются как React-компоненты через `vite-plugin-svgr`

### Изображения

Адаптивные картинки делаются через `vite-imagetools`

**Оптимизация.** `vite-plugin-image-optimizer` сжимает jpg/png при сборке с качеством 80

### Шрифты

Шрифты лежат в `src/assets/fonts/` и подключаются через `@font-face`. Используются вариативные woff2 (Roboto, обычный и курсив). Добавлен `font-display: swap`.

### Линтеры

- **Biome** для JS/TS: и линтер, и форматтер (табы, одинарные кавычки, сортировка импортов)
- **Stylelint** для CSS, конфиг `stylelint-config-standard`
- **tsc** для проверки типов.

### Прекоммит-хуки

Через **lefthook**

- `pre-commit`: Biome с автофиксом для застейдженных `.js/.ts/.tsx` и проверка типов.
- `commit-msg`: **commitlint** сообщения пишем в формате `feat: ...`, `fix: ...`, `chore: ...`

### Тесты

**Vitest** + **Testing Library**  окружение jsdom. Тесты лежат рядом с компонентами

