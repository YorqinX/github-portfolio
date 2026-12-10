export const USER = 'YorqinX';
export const API = 'https://api.github.com';
export const languagesOf = (repos) => [...new Set(repos.map((r) => r.language).filter(Boolean))];
export const formatDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
