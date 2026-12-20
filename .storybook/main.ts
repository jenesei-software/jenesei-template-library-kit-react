import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../.storybook-stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  typescript: {
    // Works because this template is on TypeScript 6.
    // If you bump the project to TypeScript 7, Storybook 10 cannot resolve the
    // tsconfig (no ts.sys) and the build fails with
    // "Cannot read properties of undefined (reading 'fileExists')".
    // In that case fall back to 'react-docgen'.
    reactDocgen: 'react-docgen-typescript',
  },
  staticDirs: ['../.storybook-public'],
  managerHead: (head) => ` 
    ${head}
    <link rel="shortcut icon" href="icons/icon-64x64-favicon.ico" />
    <link
        rel="icon"
        type="image/png"
        sizes="64x64"
        href="icons/icon-64x64-favicon.ico"
    />
    <link rel="apple-touch-icon" sizes="180x180" href="icons/icon-180x180.png" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
    />
  `,
};
export default config;
