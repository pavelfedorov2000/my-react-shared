# @pavelfedorov/react-shared

Общий набор для React + TypeScript проектов: константы, утилиты, типы, хуки, модуль табов, SCSS-миксины
и пресеты ESLint / Stylelint / tsconfig. Вынесено из проекта YourBank, чтобы не писать одно и то же в каждом проекте.

## Что внутри

| Подпуть | Содержимое |
|---|---|
| `/constants` | `KEYS`, `FOCUSABLE_SELECTOR`, `FOCUS_OPTIONS`, `EXTERNAL_LINK_ATTRS`, `MEDIA_QUERIES`, `MEDIA_DIRECTIONS`, `GENERAL_MODS`, `SPECIAL_CHARS`, `REG_EXP_PATTERNS`, `CONTACT_HREF_PREFIXES` |
| `/utils` | `cn`, `getClassNameByMods`, `getAriaIdList`, `focusById`, `focusFirstInside`, `getEmailHref`, `getPhoneHref`, `getIsExternalLink`, `getIsInternalLink`, `getMediaQuery`, `getIsReducedMotion`, `getScrollBehavior`, `getIsLightColor` |
| `/hooks` | `useBooleanState`, `useLatestRef`, `useMediaQuery`, `useKeyDown`, `useClickOutside`, `useInertOutside`, `useScrollLock`, `useScrollToTop`, `useScrollActiveIntoView`, `useIsScrolledPast`, `useIsWindowLoaded`, `useCollapsibleList`, `useMobileMenu`, `usePreloader` |
| `/tabs` | `useTabs`, `getTabProps` и типы — табы по паттерну WAI-ARIA (связка id, клавиатура) |
| `/types` | `TWithChildren`, `TWithClassName`, `TNullable`, `TMaybe`, `TSkippable`, `TPropsMods`, `TWithPropsMods`, `TClassValue`, `TKey`, `TMediaDirection`, `TTitleAs` |
| `/react` | дополнения типов React: CSS-переменные в `style` без каста, `inert` |
| `/scss` | миксины `responsive`, `hover-fine-pointer`, `reduced-motion`, функция `fluid`, настраиваемые `$breakpoints` |
| `/eslint` | `createEslintConfig()` — порядок импортов, `key` первым в JSX (`shared/jsx-key-first`) |
| `/stylelint` | порядок свойств по группам, `@include responsive` внизу, целые `%` и `deg` |
| `/tsconfig` | базовый `tsconfig`: `strict`, `noUncheckedIndexedAccess`, `moduleResolution: bundler` |

Чего здесь нет намеренно: всего, что знает про конкретный проект (иконки, роуты, тексты, брейкпоинты дизайна,
компоненты со стилями дизайна, `Link` конкретного фреймворка).

## Подключение

Требуется Node 22+. `react` — peer-зависимость: берётся из проекта (две копии React сломали бы хуки).

**Во время разработки пакета** — локальная ссылка, правки видны в проекте сразу:

```bash
cd my-react-shared && npm run dev      # пересборка при изменениях
cd ../your-project && npm link ../my-react-shared
```

**В проекте (и в CI)** — git-зависимость по тегу: npm скачает репозиторий и соберёт его (`prepare`).

```json
"@pavelfedorov/react-shared": "github:pavelfedorov2000/my-react-shared#v0.1.0"
```

## Использование

```ts
import { KEYS, FOCUS_OPTIONS } from "@pavelfedorov/react-shared/constants";
import { useBooleanState, useMobileMenu } from "@pavelfedorov/react-shared/hooks";
import { cn, getClassNameByMods } from "@pavelfedorov/react-shared/utils";
import type { TWithClassName } from "@pavelfedorov/react-shared/types";
import { useTabs, getTabProps } from "@pavelfedorov/react-shared/tabs";
```

Константы расширяются в проекте спредом: `export const MODS = { ...GENERAL_MODS, active: "active" } as const;`

**Типы React** — один раз, например в `src/types/react-shared.d.ts`:

```ts
/// <reference types="@pavelfedorov/react-shared/react" />
```

**SCSS** — брейкпоинты проекта передаются при подключении (по умолчанию `sm: 768px, lg: 1440px, xxl: 1920px`):

```scss
@use "@pavelfedorov/react-shared/scss" as * with ($breakpoints: (sm: 768px, lg: 1440px, xxl: 1920px));

.card {
  @include responsive(padding, (16px, 24px, null, 40px)); // default, sm, lg, xxl
  @include hover-fine-pointer { color: var(--color-accent); }
}
```

Через webpack (Gatsby, Next) путь разрешается сам; в «голом» Sass нужен `NodePackageImporter` и префикс `pkg:`.

**ESLint** (`eslint.config.mjs`):

```js
import { createEslintConfig } from "@pavelfedorov/react-shared/eslint";

export default createEslintConfig({
  ignores: ["public/**", ".cache/**"],
  projectAliases: ["@components", "@box", "@features"], // порядок = порядок в группе импортов
});
```

Свои группы импортов целиком — опция `importGroups`.

**Stylelint** (`stylelint.config.mjs`): `export { default } from "@pavelfedorov/react-shared/stylelint";`

**tsconfig**: `{ "extends": "@pavelfedorov/react-shared/tsconfig", "compilerOptions": { "paths": { … } } }`

Плагины ESLint / Stylelint — опциональные peer-зависимости: ставятся в проект, если пресет используется.

## Разработка

```bash
npm run build        # dist/: ESM + .d.ts по подпутям
npm run dev          # то же в режиме watch
npm run typecheck
npm run lint && npm run lint:styles
```

## Версии

[semver](https://semver.org/): ломающие изменения — только в мажорной версии. Новая версия = запись в `CHANGELOG.md`,
поднятый `version` в `package.json` и git-тег `vX.Y.Z`; проекты переходят на неё, меняя тег в зависимости.
