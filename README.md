# Storybook Addon Version

[![npm version](https://badge.fury.io/js/storybook-version.svg)](https://www.npmjs.com/package/storybook-version)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Storybook Addon Version](https://storybook.js.org/addons/storybook-version/) displays the version of a component or package directly in the [Storybook](https://storybook.js.org) toolbar, making it easy to identify which version is currently being viewed.

## Requirements

- Storybook `11.x`
- Node.js `22.12` or newer

Using an older Storybook? See [Storybook compatibility](#storybook-compatibility).

## Installation

```sh
npm install storybook-version --save-dev
# or
yarn add storybook-version --dev
# or
pnpm add storybook-version --save-dev
```

## Setup

### 1. Register the addon

Add the addon to the `addons` array in your Storybook `main` configuration file:

```ts
// .storybook/main.ts
import { defineMain } from '@storybook/your-framework/node'; // e.g. @storybook/react-vite/node

export default defineMain({
  // ...
  addons: ['storybook-version'],
});
```

### 2. (Optional) Register it in `preview` for type-safe parameters

If you use [CSF factories](https://storybook.js.org/docs/api/csf/csf-next) (CSF 4, the default in Storybook 11), also add the addon to your `preview`. This makes the `version` parameter type-checked in `preview`, in `meta` and in every story:

```ts
// .storybook/preview.ts
import { definePreview } from '@storybook/your-framework'; // e.g. @storybook/react-vite
import versionAddon from 'storybook-version';

export default definePreview({
  addons: [versionAddon()],
  parameters: {
    version: { major: '1', minor: '2', patch: '3' },
  },
});
```

### 3. Configure the version

Set the `version` parameter to provide the version information to display.

#### Parameters

| Property  | Required | Type                               | Description                                                                         | Example                                          |
| --------- | :------: | ---------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------ |
| `major`   |    ✔     | `string \| number`                 | Major version number                                                                | `'1'`                                            |
| `minor`   |    ✔     | `string \| number`                 | Minor version number                                                                | `'2'`                                            |
| `patch`   |    ✔     | `string \| number`                 | Patch version number                                                                | `'3'`                                            |
| `postfix` |          | `string`                           | Additional version label (e.g. pre-release identifier), appended after a dash (`-`) | `'beta.1'`                                       |
| `style`   |          | `Record<string, string \| number>` | CSS properties to override the default badge style, in kebab-case or camelCase      | `{ color: 'red', 'border-width': '2px' }`        |

The example above renders `1.2.3-beta.1`.

The badge is not rendered when the `version` parameter is missing, set to `null`, or when `major`, `minor` or `patch` is empty.

#### Global configuration

To apply a version across all stories, set the parameter globally in your `preview`:

```ts
// .storybook/preview.ts
import type { Preview } from '@storybook/your-framework';

const preview: Preview = {
  parameters: {
    version: {
      major: '1',
      minor: '2',
      patch: '3',
    },
  },
};

export default preview;
```

> **Tip:** to always show your package's own version, read it from your `package.json`:
>
> ```ts
> import pkg from '../package.json';
>
> const [major, minor, patch] = pkg.version.split(/[.-]/);
> // parameters: { version: { major, minor, patch } }
> ```

#### Story-level configuration

Override or set the version for a specific component by adding the `version` parameter to its default export (meta), or to a single story:

```ts
// Button.stories.ts
export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    version: {
      major: '4',
      minor: '2',
      patch: '0',
      postfix: 'rc3',
      style: {
        color: 'red',
        'font-weight': '900',
      },
    },
  },
};
```

With CSF factories:

```ts
// Button.stories.ts
import preview from '../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  parameters: {
    version: { major: '4', minor: '2', patch: '0', postfix: 'rc3' },
  },
});

export const Primary = meta.story({ args: { primary: true } });
```

> Story-level parameters take precedence over component-level parameters, which take precedence over global parameters, so you can show different versions per component.
>
> Storybook deep-merges parameter objects, so a `postfix` or `style` set globally is inherited by components that don't override it. Set `postfix: ''` to clear an inherited postfix.

#### Hiding the badge

Set the parameter to `null` to hide the badge for a component or story, even when a global version is configured:

```ts
export default {
  title: 'Internal/Playground',
  parameters: {
    version: null,
  },
};
```

### TypeScript

The package ships its own type definitions:

```ts
import type { AddonParamVersion, VersionParameters } from 'storybook-version';

const version: AddonParamVersion = { major: '1', minor: '2', patch: '3' };
```

## Migrating from `0.1.x` (Storybook 10)

1. Upgrade Storybook to version 11 first (`npx storybook@latest upgrade`) and make sure Node.js is `22.12` or newer.
2. Upgrade this addon to the latest version.
3. No configuration change is required: the `addons` entry and the `version` parameter work exactly as before.
4. Optionally, register the addon in `definePreview` to get type-safe parameters (see [Setup](#2-optional-register-it-in-preview-for-type-safe-parameters)).

What changed:

- The package is now ESM-only and requires Storybook 11 (`peerDependencies: storybook ^11.0.0`).
- `react` and `react-dom` are no longer peer dependencies: the badge is rendered by Storybook's own UI.
- `major`, `minor` and `patch` also accept numbers, and `style` accepts camelCase properties.
- Incomplete versions (e.g. a missing `patch`) no longer render `undefined` in the toolbar; the badge is hidden instead.

## Storybook compatibility

| Storybook version | Addon version |
| ----------------- | ------------- |
| `6`               | `0.1.1`       |
| `8`               | `0.1.2`       |
| `9`               | `0.1.4`       |
| `10`              | `0.1.9`       |
| `11`              | latest        |

To install a specific version, e.g. for Storybook 10:

```sh
npm install storybook-version@0.1.9 --save-dev
```

## Development

```sh
yarn install
yarn start          # build in watch mode and start the local Storybook on http://localhost:6006
yarn test           # unit tests (Vitest)
yarn typecheck      # TypeScript, including CSF factories type tests
yarn build          # build the addon into dist/
yarn verify         # typecheck + test + build + build the local Storybook (run before each release)
```

The local Storybook in `.storybook/` loads the built addon from the repository root through its package `exports`, exactly like a consumer project would, so run `yarn build` (or `yarn start`) before `yarn storybook`.

## License

[MIT](./LICENSE)
