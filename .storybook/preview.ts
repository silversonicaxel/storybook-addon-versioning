import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  parameters: {
    // Global version, shown for every story that doesn't override it
    version: {
      major: '1',
      minor: '0',
      patch: '0',
    },
  },
  tags: ['autodocs'],
}

export default preview
