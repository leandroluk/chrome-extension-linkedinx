import js from '@eslint/js'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import {defineConfig} from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  // globals ignores files
  {ignores: ['dist/', 'node_modules/']},

  // react global settings
  {settings: {react: {version: '19.0'}}},

  // base JS + TS without type-aware (apply to all files)
  js.configs.recommended,
  tseslint.configs.recommended,

  // config files from root — use tsconfig.node.json
  {
    files: ['*.config.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.node.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // source files — use tsconfig.json
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // React — native flat configs
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
  reactHooks.configs.flat.recommended,

  // react-refresh + global settings
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {'react-refresh': reactRefresh},
    rules: {},
  },

  // typescript-eslint
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unsafe-function-type': 'off',
    },
  },
)