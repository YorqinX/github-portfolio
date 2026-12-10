import useFetch from '../hooks/useFetch';
import Status from '../Status';
import { API, USER } from '../github';
import { skills } from '../data';

function About() {
  const { data: profile, loading, error } = useFetch(`${API}/users/${USER}`);

  return (
    <>
      <h1>About me</h1>
      <Status loading={loading} error={error} />
      {profile && (
        <>
          <img className="avatar" src={profile.avatar_url} alt={`GitHub avatar of ${profile.login}`} />
          <h2>{profile.name || profile.login}</h2>
          {profile.bio && <p>{profile.bio}</p>}
          <p>{profile.followers} followers · {profile.public_repos} repos</p>
        </>
      )}
      <p>I'm 20 and study Business Administration and Computer Engineering at Gachon University. I'm also studying for ACCA, where I have passed F1 and F2 and am preparing for F3.</p>
      {Object.entries(skills).map(([group, items]) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className="chips">{items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ))}
    </>
  );
}

export default About;
