import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';
import '../css/Page.css';
import '../css/Contact.css';

const GITHUB_PROFILE = 'https://github.com/jimyty1';
const CV_URL = `${(process.env.PUBLIC_URL || '').replace(/\/$/, '')}/juan-montero-cv.pdf`;
const REPO_NAME = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

function Contact({ fillColor, onCycleFillColor }) {
  const [recentRepos, setRecentRepos] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchList(url) {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) return [];
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        if (error.name === 'AbortError') throw error;
        return [];
      }
    }

    async function loadRecentRepos() {
      try {
        const events = await fetchList('https://api.github.com/users/jimyty1/events/public?per_page=100');
        const pushedNames = events
          .filter((event) => event.type === 'PushEvent' && REPO_NAME.test(event.repo?.name))
          .map((event) => event.repo.name);
        const distinctNames = [...new Set(pushedNames)];

        if (distinctNames.length < 3) {
          const repos = await fetchList('https://api.github.com/users/jimyty1/repos?sort=pushed&direction=desc&per_page=10');
          repos.forEach((repo) => {
            if (!repo.fork && REPO_NAME.test(repo.full_name) && !distinctNames.includes(repo.full_name)) {
              distinctNames.push(repo.full_name);
            }
          });
        }

        if (!controller.signal.aborted) setRecentRepos(distinctNames.slice(0, 3));
      } catch (error) {
        if (error.name !== 'AbortError') console.warn('Could not load recent GitHub activity:', error);
      }
    }

    loadRecentRepos();
    return () => controller.abort();
  }, []);

  const tickerContent = (hidden = false) => (
    <div className="contact-ticker-set" aria-hidden={hidden}>
      <span className="contact-ticker-item">Working on:</span>
      {recentRepos.length > 0 ? recentRepos.map((name) => (
        <a
          className="contact-ticker-item"
          key={name}
          href={`https://github.com/${name}`}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
        >
          {name.split('/')[1]} <span aria-hidden="true">↗</span>
        </a>
      )) : (
        <a className="contact-ticker-item" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );

  return (
    <main className="content-page contact-page">
      <div className="contact-bar">
        <div className="contact-ticker-track">
          {tickerContent()}
          {tickerContent(true)}
        </div>
      </div>
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} className="page-eye" />
      <nav className="page-nav" aria-label="Page navigation">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
      </nav>

      <div className="contact-content">
        <div className="page-heading">
          <p className="eyebrow">Get in touch</p>
          <h1>Let’s talk<span className="heading-dot">.</span></h1>
          <p className="page-lead">Have a question, an idea, or something you would like to build together? I would be glad to hear from you.</p>
        </div>

        <section className="contact-details" aria-label="Contact links">
          <h2>Find me online</h2>
          <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/juan-md/" target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer">
            View CV (PDF) <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </main>
  );
}

export default Contact;
