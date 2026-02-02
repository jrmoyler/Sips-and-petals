import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

// Extend Vitest's expect with @testing-library/jest-dom matchers
expect.extend(matchers);

// Cleanup after each test case
afterEach(() => {
  cleanup();
});

// Mock localStorage for tests
const localStorageMock = {
  getItem: (key: string) => {
    return localStorageMock[key] || null;
  },
  setItem: (key: string, value: string) => {
    localStorageMock[key] = value;
  },
  removeItem: (key: string) => {
    delete localStorageMock[key];
  },
  clear: () => {
    Object.keys(localStorageMock).forEach(key => {
      if (!['getItem', 'setItem', 'removeItem', 'clear'].includes(key)) {
        delete localStorageMock[key];
      }
    });
  }
};

global.localStorage = localStorageMock as any;

// Mock window.scrollTo
global.scrollTo = () => {};

// Mock IntersectionObserver - Fixed to work properly with tests
class MockIntersectionObserver {
  callback: any;
  constructor(callback: any) {
    this.callback = callback;
    // Immediately trigger the callback with isIntersecting: true for testing
    setTimeout(() => {
      this.callback([{ isIntersecting: true }]);
    }, 0);
  }
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
}

global.IntersectionObserver = MockIntersectionObserver as any;
