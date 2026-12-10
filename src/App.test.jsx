import { StrictMode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const repo = (id, name, language) => ({ id, name, language, description: 'd', stargazers_count: id, forks_count: 0, updated_at: '2026-01-02T00:00:00Z', html_url: `https://github.com/x/${name}` });
const repos = [repo(1, 'site', 'JavaScript'), repo(2, 'styles', 'CSS')];

beforeEach(() => {
  global.fetch = jest.fn((url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(Object.assign(new Error('x'), { name: 'AbortError' })));
    let body = repos;
    let status = 200;
    if (url.includes('/commits')) body = [{ sha: 'a', html_url: '#', commit: { message: 'First commit', author: { date: '2026-01-02T00:00:00Z' } } }];
    else if (url.includes('/repos/YorqinX/')) body = repos[0];
    else if (url.endsWith('/users/YorqinX')) body = { login: 'YorqinX', followers: 3, public_repos: 2, avatar_url: 'a.png' };
    else if (url.includes('jsonplaceholder')) body = { title: 'post title' };
    else if (url.includes('/users/nobody')) status = 404;
    setTimeout(() => resolve({ ok: status === 200, status, json: async () => body }), 5);
  }));
});

const open = (path) => render(<StrictMode><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></StrictMode>);

test('filters repos and shows the detail with commits', async () => {
  open('/projects');
  fireEvent.click(await screen.findByRole('button', { name: 'CSS' }));
  expect(screen.getAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  fireEvent.click(screen.getByRole('link', { name: 'site' }));
  expect(await screen.findByText('First commit')).toBeInTheDocument();
});

test('shows the profile', async () => {
  open('/about');
  expect(await screen.findByText('3 followers · 2 repos')).toBeInTheDocument();
});

test('explorer shows an error for an unknown user', async () => {
  open('/explorer');
  fireEvent.change(screen.getByLabelText('GitHub username'), { target: { value: 'nobody' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('404');
});

test('exercise 2 survives StrictMode', async () => {
  open('/exercises');
  expect(await screen.findByText('post title')).toBeInTheDocument();
});

test('shows the Node-generated grades', () => {
  open('/node');
  expect(screen.getAllByRole('row')).toHaveLength(6);
});
