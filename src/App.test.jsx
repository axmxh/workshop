import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the site menu', () => {
  render(<App />);
  expect(screen.getByText(/site map/i)).toBeInTheDocument();
});
