import { action } from 'storybook/actions'

import { Page } from './Page'
import * as HeaderStories from './Header.stories'

/** Hides the version badge by setting the parameter to `null`. */
export default {
  title: 'Example/Page',
  component: Page,
  args: {
    onLogin: action('onLogin'),
    onLogout: action('onLogout'),
    onCreateAccount: action('onCreateAccount'),
  },
  parameters: {
    version: null,
  },
}

export const LoggedIn = {
  args: {
    ...HeaderStories.LoggedIn.args,
  },
}

export const LoggedOut = {
  args: {
    ...HeaderStories.LoggedOut.args,
  },
}
