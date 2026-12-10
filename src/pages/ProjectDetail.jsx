import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Status from '../Status';
import { API, USER, formatDate } from '../github';

function ProjectDetail() {
  const { name } = useParams();
  const url = `${API}/repos/${USER}/${encodeURIComponent(name)}`;
  const repo = useFetch(url);
  const commits = useFetch(`${url}/commits?per_page=3`);

  return (
    <>
      <h1>{name}</h1>
      <Status loading={repo.loading} error={repo.error} />
      {repo.data && (
        <>
          <p>{repo.data.description || 'No description yet.'}</p>
          <p>★ {repo.data.stargazers_count} · Forks {repo.data.forks_count} · {repo.data.language || 'No language'} · Updated {formatDate(repo.data.updated_at)}</p>
          <p><a href={repo.data.html_url}>Open on GitHub</a></p>
        </>
      )}
      <h2>Last 3 commits</h2>
      <Status loading={commits.loading} error={commits.error} />
      {commits.data && (
        <ul>
          {commits.data.map((c) => (
            <li key={c.sha}>
              <a href={c.html_url}>{c.commit.message.split('\n')[0]}</a> · {formatDate(c.commit.author.date)}
            </li>
          ))}
        </ul>
      )}
      <Link to="/projects">← Back to projects</Link>
    </>
  );
}

export default ProjectDetail;
