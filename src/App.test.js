import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders the navbar with the main sections', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  for (const name of ['Subjects', 'Mock Test', 'Dashboard', 'Search', 'Favorites']) {
    expect(screen.getAllByRole('link', { name }).length).toBeGreaterThan(0);
  }
});
