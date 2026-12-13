import { action } from 'storybook/actions'

import { Header } from './Header'

/** Uses the global version set in `.storybook/preview.ts`. */
export default {
  title: 'Example/Header',
  component: Header,
  args: {
    onLogin: action('onLogin'),
    onLogout: action('onLogout'),
    onCreateAccount: action('onCreateAccount'),
  },
}

export const LoggedIn = {
  args: {
    user: {},
  },
}

export const LoggedOut = {
  args: {},
}
