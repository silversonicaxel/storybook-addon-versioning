import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ADDON_PARAM_KEY } from '../src/constants'
import type { AddonParamVersion } from '../src/types'

const parameter = vi.hoisted(() => ({ current: undefined as unknown }))

vi.mock('storybook/manager-api', () => ({
  useParameter: vi.fn((key: string, defaultValue: unknown) =>
    key === 'version' && parameter.current !== undefined ? parameter.current : defaultValue,
  ),
}))

const { VersionTag } = await import('../src/views/VersionTag')

const renderWith = (version: AddonParamVersion | undefined) => {
  parameter.current = version
  return render(<VersionTag />)
}

describe('VersionTag', () => {
  beforeEach(() => {
    parameter.current = undefined
  })

  afterEach(() => {
    cleanup()
  })

  it('reads the "version" parameter', () => {
    expect(ADDON_PARAM_KEY).toBe('version')
  })

  it('renders nothing when no version parameter is set', () => {
    const { container } = renderWith(undefined)
    expect(container.innerHTML).toBe('')
  })

  it('renders nothing when the version parameter is null', () => {
    const { container } = renderWith(null)
    expect(container.innerHTML).toBe('')
  })

  it('renders the formatted version with a title', () => {
    renderWith({ major: '1', minor: '2', patch: '3', postfix: 'beta.1' })
    const badge = screen.getByTestId('storybook-version')
    expect(badge.textContent).toBe('1.2.3-beta.1')
    expect(badge.getAttribute('title')).toBe('Version 1.2.3-beta.1')
  })

  it('applies default and custom styles (kebab-case and camelCase)', () => {
    renderWith({
      major: '4',
      minor: '2',
      patch: '0',
      style: { color: 'red', 'font-weight': '900', fontSize: '24px' },
    })
    const style = getComputedStyle(screen.getByTestId('storybook-version'))
    expect(style.color).toBe('red')
    expect(style.fontWeight).toBe('900')
    expect(style.fontSize).toBe('24px')
    expect(style.textTransform).toBe('uppercase')
  })

  it('does not leak the style object to the DOM as an attribute', () => {
    renderWith({ major: '1', minor: '0', patch: '0', style: { color: 'blue' } })
    const badge = screen.getByTestId('storybook-version')
    expect(badge.hasAttribute('customstyle')).toBe(false)
    expect(badge.hasAttribute('customStyle')).toBe(false)
  })
})
