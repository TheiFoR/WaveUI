# Wave UI

18 компонентов для Vue 3 с поддержкой TypeScript.

[Релизы](https://github.com/TheiFoR/WaveUI/releases)

## Установка

Вместо `URL_АРХИВА` вставьте ссылку на `.tgz` нужной версии из [релизов](https://github.com/TheiFoR/WaveUI/releases).

**Yarn**

```sh
yarn add --exact vue@3.5.42 @lucide/vue@1.96.0 "URL_АРХИВА"
```

**npm**

```sh
npm install --save-exact vue@3.5.42 @lucide/vue@1.96.0 "URL_АРХИВА"
```

Для локального архива укажите путь, например `file:../downloads/wave-ui-kit-0.1.0.tgz`.

## Подключить компоненты

Один раз импортируйте стили в `main.ts` или `main.js`.

```ts
import 'wave-ui-kit/style.css'
```

Добавьте кнопку в `App.vue`.

```vue
<script setup lang="ts">
import { UiButton } from 'wave-ui-kit'
</script>

<template>
  <UiButton>Сохранить</UiButton>
</template>
```

## Запустить превью

Для первого запуска скачайте исходники через **Code → Download ZIP**. Распакуйте архив и выполните команды в корне Wave UI.

```sh
npm ci
npm run dev
```

При следующих запусках достаточно `npm run dev`.

## Команды

| Команда | Что делает |
| --- | --- |
| `yarn dev` | Запускает превью |
| `yarn check` | Проверяет типы и стили |
| `yarn test` | Запускает тесты |
| `yarn build` | Собирает архив библиотеки в `releases/` |
| `yarn build:preview` | Собирает превью в `preview/dist/` |
| `yarn check:release` | Запускает проверки и тесты, собирает превью и проверяет архив библиотеки |
