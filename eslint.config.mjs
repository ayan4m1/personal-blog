import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import { flatConfigs as importConfig } from 'eslint-plugin-import-x';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';

const { configs: reactConfig } = reactPlugin;
const { configs: hooksConfig } = reactHooksPlugin;

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  importConfig.recommended,
  importConfig.react,
  importConfig.typescript,
  reactConfig.flat['recommended'],
  reactConfig.flat['jsx-runtime'],
  hooksConfig.flat['recommended-latest'],
  {
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      // TypeScript already checks these, and they misread CommonJS typings
      'import-x/default': 0,
      'import-x/no-named-as-default-member': 0
    },
    settings: {
      react: {
        version: 'detect'
      },
      'import-x/resolver-next': [createTypeScriptImportResolver()]
    }
  },
  {
    files: ['gatsby-*.js'],
    languageOptions: {
      globals: globals.node
    },
    rules: {
      '@typescript-eslint/no-require-imports': 0
    }
  },
  prettierPlugin
];
