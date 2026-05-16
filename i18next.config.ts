import { defineConfig } from 'i18next-cli';

export default defineConfig({
  locales: ['en', 'de'],
  extract: {
    defaultNS: 'common',
    input: ['src/**/*.{js,jsx,ts,tsx}'],
    output: 'src/shared/assets/locales/{{language}}/{{namespace}}.i18n.json',
  },
  types: {
    input: 'src/shared/assets/locales/en/*.i18n.json',
    output: 'src/shared/types/i18next.d.ts',
    resourcesFile: 'src/shared/types/resources.d.ts',
  },
});
