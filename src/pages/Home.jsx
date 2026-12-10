import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <h1>Hi, I'm Yorqin.</h1>
      <p>A student from Uzbekistan with a double major in Business Administration and Computer Engineering, working towards a career in finance.</p>
      <Link className="button" to="/projects">View projects</Link>
    </>
  );
}

export default Home;
