import { readFileSync } from 'node:fs'
import { defineConfig, type Options } from 'tsup'

// Minimum Node.js version supported by Storybook 11
const NODE_TARGET = 'node22.12'

type BundlerConfig = {
  bundler: {
    managerEntries?: string[]
    previewEntries?: string[]
    nodeEntries?: string[]
  }
}

export default defineConfig(() => {
  const packageJson = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as BundlerConfig
  const { managerEntries = [], previewEntries = [], nodeEntries = [] } = packageJson.bundler

  const commonConfig: Options = {
    clean: false,
    format: ['esm'],
    treeshake: true,
    splitting: true,
    // Provided by Storybook at runtime: never bundle them, never list them as dependencies
    external: ['react', 'react-dom', '@storybook/icons'],
  }

  const configs: Options[] = []

  // Loaded in the manager UI; Storybook bundles these again, so esnext is fine
  if (managerEntries.length) {
    configs.push({ ...commonConfig, entry: managerEntries, platform: 'browser', target: 'esnext' })
  }

  // Loaded in the preview iframe and imported by users (CSF factories); ship types
  if (previewEntries.length) {
    configs.push({ ...commonConfig, entry: previewEntries, platform: 'browser', target: 'esnext', dts: true })
  }

  // Loaded in Node by Storybook (presets)
  if (nodeEntries.length) {
    configs.push({ ...commonConfig, entry: nodeEntries, platform: 'node', target: NODE_TARGET })
  }

  return configs
})
