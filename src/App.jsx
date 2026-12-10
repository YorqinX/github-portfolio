import { Link, Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Explorer from './pages/Explorer';
import Exercises from './pages/Exercises';
import NodeJs from './pages/NodeJs';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:name" element={<ProjectDetail />} />
        <Route path="explorer" element={<Explorer />} />
        <Route path="exercises" element={<Exercises />} />
        <Route path="node" element={<NodeJs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
      </Route>
    </Routes>
  );
}

export default App;
