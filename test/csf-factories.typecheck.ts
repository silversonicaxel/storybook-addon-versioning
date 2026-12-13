/**
 * Compile-time checks (run by `npm run typecheck`, not by Vitest): the addon must be
 * usable with CSF factories and must type the `version` parameter.
 */
import { definePreview } from '@storybook/react-vite'

import versionAddon from '../src/index'

const preview = definePreview({
  addons: [versionAddon()],
  parameters: {
    version: { major: '1', minor: '2', patch: '3', postfix: 'beta.1', style: { color: 'red' } },
  },
})

const meta = preview.meta({
  parameters: { version: { major: 2, minor: 0, patch: 0 } },
})

export const Hidden = meta.story({ parameters: { version: null } })

// @ts-expect-error -- `patch` is required
meta.story({ parameters: { version: { major: '1', minor: '2' } } })

// @ts-expect-error -- style values must be strings or numbers
meta.story({ parameters: { version: { major: '1', minor: '2', patch: '3', style: { color: true } } } })
