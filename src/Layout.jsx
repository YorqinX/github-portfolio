import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="page">
      <header>
        <strong>Yorqin</strong>
        <nav aria-label="Primary">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/explorer">Explorer</NavLink>
          <NavLink to="/exercises">Exercises</NavLink>
          <NavLink to="/node">Node.js</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>© 2026 Yorqin. Built with React.</footer>
    </div>
  );
}

export default Layout;
