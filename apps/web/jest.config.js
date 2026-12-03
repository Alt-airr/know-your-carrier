const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/api/(.*)$': '<rootDir>/api/$1',
    '^@/components$': '<rootDir>/shared/components',
    '^@/components/(.*)$': '<rootDir>/shared/components/$1',
    '^@/hooks$': '<rootDir>/shared/hooks',
    '^@/utils$': '<rootDir>/shared/utils',
    '^@/constants$': '<rootDir>/shared/constants',
    '^@/theme$': '<rootDir>/shared/theme',
    '^@/types$': '<rootDir>/shared/types',
    '^@/store$': '<rootDir>/store',
    '^@/modules/(.*)$': '<rootDir>/modules/$1',
    '^@/models/(.*)$': '<rootDir>/models/$1',
    '^@/config/(.*)$': '<rootDir>/config/$1',
  },
};

module.exports = createJestConfig(config);
