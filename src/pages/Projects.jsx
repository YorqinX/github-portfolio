import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Status from '../Status';
import { API, USER, languagesOf } from '../github';

function Projects() {
  const { data: repos, loading, error } = useFetch(`${API}/users/${USER}/repos?per_page=100&sort=updated`);
  const [language, setLanguage] = useState('All');
  const visible = (repos || []).filter((r) => language === 'All' || r.language === language);

  return (
    <>
      <h1>Projects</h1>
      <Status loading={loading} error={error} />
      {repos && (
        <>
          <div className="filters" role="group" aria-label="Filter by language">
            {['All', ...languagesOf(repos)].map((name) => (
              <button key={name} type="button" aria-pressed={name === language} onClick={() => setLanguage(name)}>{name}</button>
            ))}
          </div>
          <div className="grid">
            {visible.map((repo) => (
              <article className="card" key={repo.id}>
                <h2><Link to={`/projects/${repo.name}`}>{repo.name}</Link></h2>
                <p>{repo.description || 'No description yet.'}</p>
                <p>★ {repo.stargazers_count} · {repo.language || 'No language'}</p>
              </article>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Projects;
