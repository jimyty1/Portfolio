import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';
import '../css/Page.css';

function About({ fillColor, onCycleFillColor }) {
  return (
    <main className="content-page about-page">
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} className="page-eye" />
      <nav className="page-nav" aria-label="Page navigation">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
      </nav>

      <div className="about-content">
        <div className="page-heading">
          <h1>About me<span className="heading-dot">.</span></h1>
        </div>

        <div className="about-layout">
          <div className="about-intro">
            <p>I’m Juan Ignacio Montero Donoso, a London-based computer science graduate from Royal Holloway. I build software across full-stack development, machine learning, and data.</p>
            <p>After a placement in BT’s Networks Division, I now work in NLP at ServiceNow, evaluating AI agent outputs and multilingual data. I like turning complex ideas into interactive tools.</p>
          </div>
          <aside className="about-details" aria-label="What I work with">
            <h2>What I work with</h2>
            <p>Python · TypeScript · JavaScript · C · React · Node.js · SQL · PyTorch · PostgreSQL</p>
            <a href="https://github.com/jimyty1" target="_blank" rel="noopener noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default About;
