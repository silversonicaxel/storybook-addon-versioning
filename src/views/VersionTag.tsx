import React from 'react'
import { useParameter } from 'storybook/manager-api'
import { styled } from 'storybook/theming/emotion'

import { ADDON_PARAM_KEY } from '../constants'
import type { AddonParamVersion, AddonParamVersionStyle } from '../types'
import { formatVersion } from '../utils'

const Badge = styled.span<{ customStyle?: AddonParamVersionStyle }>(
  {
    alignSelf: 'center',
    borderRadius: '0.25em',
    fontSize: 11,
    fontWeight: 700,
    lineHeight: '20px',
    padding: '0 0.5em',
    textDecoration: 'none',
    textTransform: 'uppercase',
    userSelect: 'none',
    whiteSpace: 'nowrap',
  },
  ({ customStyle }) => customStyle ?? {},
)

export const VersionTag = () => {
  const version = useParameter<AddonParamVersion>(ADDON_PARAM_KEY, null)
  const text = formatVersion(version)

  if (text === null) {
    return null
  }

  const customStyle = version && typeof version.style === 'object' ? version.style : undefined

  return (
    <Badge customStyle={customStyle} title={`Version ${text}`} data-testid="storybook-version">
      {text}
    </Badge>
  )
}

export default VersionTag
