// Week 14 practice challenge: GitHub Repository Explorer
import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import Status from '../Status';
import { API, formatDate, languagesOf } from '../github';

function Explorer() {
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [language, setLanguage] = useState('All');
  const url = username ? `${API}/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated` : null;
  const { data: repos, loading, error } = useFetch(url);
  const visible = (repos || []).filter((r) => language === 'All' || r.language === language);

  const submit = (e) => {
    e.preventDefault();
    setUsername(input.trim());
    setLanguage('All');
  };

  return (
    <>
      <h1>GitHub Repository Explorer</h1>
      <form onSubmit={submit}>
        <label>GitHub username<input value={input} onChange={(e) => setInput(e.target.value)} /></label>
        <button type="submit">Search</button>
      </form>
      <Status loading={loading} error={error} />
      {repos && repos.length === 0 && <p>This user has no public repositories.</p>}
      {repos && repos.length > 0 && (
        <>
          <label>Language
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {['All', ...languagesOf(repos)].map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <div className="grid">
            {visible.map((repo) => (
              <a className="card" key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer">
                <strong>{repo.name}</strong>
                <p>{repo.description || 'No description.'}</p>
                <p>⭐ {repo.stargazers_count} · {repo.language || 'No language'}</p>
                <p>Updated {formatDate(repo.updated_at)}</p>
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Explorer;
