import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { config as baseConfig } from '@repo/eslint-config/base';

export default tseslint.config(...baseConfig, {
  files: ['src/**/*.ts', 'src/**/*.mts'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': 'warn',
  },
});
