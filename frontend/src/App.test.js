import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Smart Cooking Assistant title', () => {
  render(<App />);
  const titleElement = screen.getByText(/smart cooking assistant/i);
  expect(titleElement).toBeInTheDocument();
});