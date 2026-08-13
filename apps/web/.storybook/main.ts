import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  addons: [],
  framework: '@storybook/react-vite',
  core: {
    disableTelemetry: true,
  },
  async viteFinal(config) {
    const plugins = (config.plugins ?? []).flat().filter((plugin) => {
      if (!plugin || typeof plugin !== 'object' || !('name' in plugin)) {
        return true;
      }
      const name = String(plugin.name);
      return !name.startsWith('vite-plugin-pwa');
    });
    return { ...config, plugins };
  },
};

export default config;
