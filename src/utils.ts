import type { AddonParamVersion } from './types'

const isPresent = (value: unknown): value is string | number =>
  (typeof value === 'string' && value.trim() !== '') ||
  (typeof value === 'number' && Number.isFinite(value))

/**
 * Builds the label shown in the toolbar (e.g. `1.2.3` or `1.2.3-beta.1`).
 * Returns `null` when the parameter is missing or incomplete, so nothing is rendered.
 */
export const formatVersion = (version: AddonParamVersion | undefined): string | null => {
  if (version === null || typeof version !== 'object') {
    return null
  }

  const { major, minor, patch, postfix } = version

  if (!isPresent(major) || !isPresent(minor) || !isPresent(patch)) {
    return null
  }

  const base = `${major}.${minor}.${patch}`
  const suffix = typeof postfix === 'string' && postfix.trim() !== '' ? `-${postfix.trim()}` : ''

  return `${base}${suffix}`
}
