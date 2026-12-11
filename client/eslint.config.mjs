import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'

const SCRIPT_FILES = '**/*.{jsx,mjs}'
const TOOLING_SCRIPT_FILES = 'scripts/**/*.mjs'

export default [
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  {
    files: [SCRIPT_FILES],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser,
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: 'detect' } },
    rules: {
      'no-unused-vars': 'error',
      'react/jsx-uses-vars': 'error',
      'react/jsx-key': 'error',
      'react/jsx-no-comment-textnodes': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['vite.config.mjs', 'eslint.config.mjs', TOOLING_SCRIPT_FILES],
    languageOptions: { globals: globals.node },
  },
]
