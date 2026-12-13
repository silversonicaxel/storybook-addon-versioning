/**
 * CSS declarations applied to the toolbar badge.
 * Keys can be written in kebab-case (`'font-weight'`) or camelCase (`fontWeight`).
 */
export type AddonParamVersionStyle = Record<string, string | number>

export type AddonParamVersion =
  | {
      major: string | number
      minor: string | number
      patch: string | number
      postfix?: string
      style?: AddonParamVersionStyle
    }
  | null

/** Parameters contributed by this addon, used to type stories when using CSF factories. */
export interface VersionParameters {
  /**
   * Version shown in the Storybook toolbar. Set to `null` to hide the badge.
   *
   * @see https://github.com/silversonicaxel/storybook-addon-versioning#readme
   */
  version?: AddonParamVersion
}

export interface VersionTypes {
  parameters: VersionParameters
}
