import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Smoke Test', () => {
  it('renders login page by default when unauthenticated', () => {
    render(<App />);
    expect(screen.getByText(/Sign in to your full-stack TaskPulse workspace/i)).toBeDefined();
  });
});
