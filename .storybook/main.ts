import { fileURLToPath } from 'node:url'
import { defineMain } from '@storybook/react-vite/node'

// Load this addon from the repository root, exactly like a consumer would load the
// published package: Storybook resolves its `manager` and `preview` exports.
// Run `npm run build` (or `npm start`) first so that `dist/` exists.
const addonVersion = fileURLToPath(new URL('..', import.meta.url))

export default defineMain({
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs', addonVersion],
  framework: '@storybook/react-vite',
})
