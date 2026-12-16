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
  expect(screen.getByRole('link', { name: /View CV \(PDF\)/i })).toHaveAttribute('href', '/juan-montero-cv.pdf');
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
  expect(screen.getAllByRole('article')).toHaveLength(8);
  expect(screen.getAllByRole('article')[0]).toHaveTextContent('PhysLab');
  expect(screen.getByRole('button', { name: /change grid fill color/i })).toBeInTheDocument();
});

test('shows the three most recently pushed distinct repositories on Contact', async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { type: 'PushEvent', repo: { name: 'jimyty1/first' } },
      { type: 'PushEvent', repo: { name: 'jimyty1/first' } },
      { type: 'PushEvent', repo: { name: 'jimyty1/second' } },
      { type: 'PushEvent', repo: { name: 'jimyty1/third' } },
      { type: 'PushEvent', repo: { name: 'jimyty1/fourth' } },
    ],
  });

  try {
    render(
      <MemoryRouter initialEntries={['/contact']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/juan-md/');
    expect(screen.getByRole('link', { name: /View CV \(PDF\)/i })).toHaveAttribute('href', '/juan-montero-cv.pdf');
    expect(await screen.findByRole('link', { name: /first/i })).toHaveAttribute('href', 'https://github.com/jimyty1/first');
    expect(screen.getByRole('link', { name: /second/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /third/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /fourth/i })).not.toBeInTheDocument();
  } finally {
    global.fetch = originalFetch;
  }
});
