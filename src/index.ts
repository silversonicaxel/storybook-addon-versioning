import { definePreviewAddon } from 'storybook/internal/csf'

import addonAnnotations from './preview'
import type { VersionTypes } from './types'

export { ADDON_ID, ADDON_PARAM_KEY } from './constants'
export { formatVersion } from './utils'
export type { AddonParamVersion, AddonParamVersionStyle, VersionParameters, VersionTypes } from './types'

export default () => definePreviewAddon<VersionTypes>(addonAnnotations)
