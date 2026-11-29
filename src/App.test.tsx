import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the site header', () => {
    render(<App />);
    expect(screen.getByText(/MIGUELHUB/i)).toBeTruthy();
  });

  it('renders track cards', () => {
    render(<App />);
    expect(screen.getAllByRole('button').length).toBeGreaterThan(0);
  });
});
