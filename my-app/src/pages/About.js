import { useState } from 'react';
import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';
import '../css/Page.css';

const CV_URL = `${(process.env.PUBLIC_URL || '').replace(/\/$/, '')}/juan-montero-cv.pdf`;

function About({ fillColor, onCycleFillColor }) {
  const [mobileSection, setMobileSection] = useState('story');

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

        <div className="about-mobile-switch" aria-label="About sections">
          <button type="button" aria-pressed={mobileSection === 'story'} onClick={() => setMobileSection('story')}>My story</button>
          <button type="button" aria-pressed={mobileSection === 'details'} onClick={() => setMobileSection('details')}>Skills &amp; CV</button>
        </div>

        <div className={`about-layout about-show-${mobileSection}`}>
          <div className="about-intro">
            <p>I came to the UK as an international student to study computer science at Royal Holloway. During a placement at BT, I discovered how much I enjoy making sense of complex systems. Today I work with multilingual AI at ServiceNow.</p>
            <p>My curiosity has taken me from building an interactive physics lab to researching natural gas term structures. Outside code, I play saxophone and guitar, and enjoy football aswell as climbing. I like bringing those different ways of thinking to data-driven solutions: asking a question, exploring the evidence, and seeing what I can build from it.</p>
          </div>
          <aside className="about-details" aria-label="What I work with">
            <h2>What I work with</h2>
            <p><strong>Languages</strong> Python · TypeScript · JavaScript · C · SQL · Dart</p>
            <p><strong>Web &amp; apps</strong> React · Node.js · Express · Flutter · PostgreSQL</p>
            <p><strong>AI &amp; data</strong> PyTorch · NLP · LLMs · Tableau</p>
            <div className="about-links">
              <a href="https://github.com/jimyty1" target="_blank" rel="noopener noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a>
              <a href={CV_URL} target="_blank" rel="noopener noreferrer">View CV (PDF) <span aria-hidden="true">↗</span></a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default About;
