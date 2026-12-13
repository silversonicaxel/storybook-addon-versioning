import type { ProjectAnnotations, Renderer } from 'storybook/internal/types'

/**
 * The version badge lives entirely in the manager UI, so the addon contributes
 * no preview annotations. The module is kept so that the addon can be registered
 * with CSF factories (`definePreview({ addons: [versionAddon()] })`).
 */
const preview: ProjectAnnotations<Renderer> = {}

export default preview
