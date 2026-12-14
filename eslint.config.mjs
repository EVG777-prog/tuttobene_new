import js from '@eslint/js';
import globals from 'globals';
import json from '@eslint/json';
import markdown from '@eslint/markdown';
import css from '@eslint/css';
import { defineConfig } from 'eslint/config';

const siteScriptGlobals = {
  GOOGLE_DOCS_API: 'readonly',
  SHEET_ID: 'readonly',
  MONO_TOKEN: 'readonly',
  REDIRECT_URL: 'readonly',
  EMAILJS_PUBLIC_KEY: 'readonly',
  EMAILJS_SERVICE_ID: 'readonly',
  EMAILJS_TEMPLATE_ID_SIGN: 'readonly',
  EMAILJS_TEMPLATE_ID_TELEGRAM: 'readonly',
  emailjs: 'readonly',
  faqData: 'readonly',
  reviews: 'readonly',
  getLessons: 'readonly',
  getRates: 'readonly',
  getTeachers: 'readonly',
  getCountGoogleReviews: 'readonly',
  showTeacherVideo: 'readonly',
};

export default defineConfig([
  {
    ignores: ['node_modules/**', 'package-lock.json'],
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: siteScriptGlobals,
    },
  },
  {
    files: [
      'data/**/*.js',
      'scripts/getDataGoogleSheet.js',
      'scripts/video-modal.js',
    ],
    rules: {
      'no-unused-vars': 'off',
      'no-redeclare': 'off',
    },
  },
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },
  {
    files: ['**/*.jsonc'],
    plugins: { json },
    language: 'json/jsonc',
    extends: ['json/recommended'],
  },
  {
    files: ['**/*.json5'],
    plugins: { json },
    language: 'json/json5',
    extends: ['json/recommended'],
  },
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/commonmark',
    extends: ['markdown/recommended'],
  },
  {
    files: ['**/*.css'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
    rules: {
      'css/no-invalid-properties': ['error', { allowUnknownVariables: true }],
      'css/use-baseline': 'off',
    },
  },
]);
