import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('shows the About page from its menu link', () => {
  render(
    <MemoryRouter initialEntries={['/about']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /About me/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /find me on github/i })).toHaveAttribute('href', 'https://github.com/jimyty1');
  expect(screen.getByRole('button', { name: /change grid fill color/i })).toBeInTheDocument();
});

test('chooses an eye color from the palette on load', () => {
  const random = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  try {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('button', { name: /change grid fill color/i })).toHaveAttribute(
      'aria-label',
      'Change grid fill color. Current color #788f78'
    );
  } finally {
    random.mockRestore();
  }
});

test('shows project links on the Projects page', () => {
  render(
    <MemoryRouter initialEntries={['/projects']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /Projects/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View PhysLab on GitHub' })).toHaveAttribute('href', 'https://github.com/jimyty1/Final-Year-Project');
  expect(screen.getByRole('link', { name: 'Handwritten Character Recognition' })).toHaveAttribute('href', 'https://github.com/jimyty1/NIST-Model');
  expect(screen.getAllByRole('article')).toHaveLength(6);
  expect(screen.getByRole('button', { name: /change grid fill color/i })).toBeInTheDocument();
});
