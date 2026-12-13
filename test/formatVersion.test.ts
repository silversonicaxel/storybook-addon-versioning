import { describe, expect, it } from 'vitest'

import { formatVersion } from '../src/utils'

describe('formatVersion', () => {
  it('formats major.minor.patch', () => {
    expect(formatVersion({ major: '1', minor: '2', patch: '3' })).toBe('1.2.3')
  })

  it('appends the postfix with a dash', () => {
    expect(formatVersion({ major: '4', minor: '2', patch: '0', postfix: 'rc3' })).toBe('4.2.0-rc3')
  })

  it('accepts numeric parts, including zero', () => {
    expect(formatVersion({ major: 0, minor: 0, patch: 1 })).toBe('0.0.1')
  })

  it('ignores an empty or blank postfix', () => {
    expect(formatVersion({ major: '1', minor: '0', patch: '0', postfix: '' })).toBe('1.0.0')
    expect(formatVersion({ major: '1', minor: '0', patch: '0', postfix: '  ' })).toBe('1.0.0')
  })

  it('returns null when the parameter is not set', () => {
    expect(formatVersion(null)).toBeNull()
    expect(formatVersion(undefined)).toBeNull()
  })

  it('returns null when a required part is missing or invalid', () => {
    // @ts-expect-error -- simulating an incomplete user parameter
    expect(formatVersion({ major: '1', minor: '2' })).toBeNull()
    expect(formatVersion({ major: '1', minor: '', patch: '3' })).toBeNull()
    expect(formatVersion({ major: '1', minor: '2', patch: Number.NaN })).toBeNull()
  })

  it('returns null for non-object values', () => {
    // @ts-expect-error -- simulating a wrongly typed user parameter
    expect(formatVersion('1.2.3')).toBeNull()
  })
})
