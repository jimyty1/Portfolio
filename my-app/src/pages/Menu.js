import '../css/Menu.css';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/AvenirLTStd-Black.otf';
import '../fonts/Amelaryas.otf';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import EyeButton from '../components/EyeButton';

const FEATURED_WORK = [
  {
    name: 'Aurum',
    type: 'Commissioned fashion concept',
    description: 'A React storefront prototype with image-led browsing, auction and journal sections.',
    url: 'https://aurum-snowy-seven.vercel.app/',
    external: true,
  },
  {
    name: 'Handwriting recognition',
    type: 'Browser demo · On-device model',
    description: 'Draw a character, then watch the model make its guess.',
    url: '/projects/character-recognition',
  },
  {
    name: 'Financial modelling',
    type: 'Notebook snapshots',
    description: 'Simulated stock price paths and their final distribution.',
    url: 'https://github.com/jimyty1/Computational-Finance',
    external: true,
  },
];
const DEMO_COUNT = FEATURED_WORK.length;

function Menu({ fillColor, onCycleFillColor }) {
  const demoTrack = useRef(null);
  const [currentDemo, setCurrentDemo] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeWork = FEATURED_WORK[currentDemo];

  useEffect(() => {
    if (isPaused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const delay = 6500 + Math.random() * 2500;
    const timer = window.setTimeout(() => {
      const nextDemo = (currentDemo + 1) % DEMO_COUNT;
      demoTrack.current?.scrollTo({ left: nextDemo * demoTrack.current.clientWidth, behavior: 'auto' });
      setCurrentDemo(nextDemo);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [currentDemo, isPaused]);

  function showDemo(nextDemo) {
    demoTrack.current?.scrollTo({
      left: nextDemo * demoTrack.current.clientWidth,
      behavior: 'auto',
    });
    setCurrentDemo(nextDemo);
  }

  return (
    <div className="menu-box">
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} />
      <div className="menu-position">
        <Link className="text-box menu-text menu-item-about" to="/about">
          ABOUT
        </Link>

        <Link className="text-box menu-text menu-item-contact" to="/contact">
          CONTACT
        </Link>

        <Link className="text-box menu-text menu-item-projects" to="/projects">
          PROJECTS
        </Link>
      </div>

      <aside
        className="demo-widget"
        aria-labelledby="demo-widget-heading"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
        }}
      >
        <div className="demo-widget-heading">
          <h2 id="demo-widget-heading">A few things I’ve worked on<span aria-hidden="true">.</span></h2>
        </div>

        <div
          className="demo-widget-track"
          ref={demoTrack}
          onScroll={(event) => setCurrentDemo(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
          aria-label="Selected work, swipe to browse"
        >
        <div className="demo-widget-item" aria-hidden={currentDemo !== 0}>
          <a className="demo-widget-visual" href="https://aurum-snowy-seven.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open the Aurum concept website" tabIndex={currentDemo === 0 ? 0 : -1}>
            <img src="/images/aurum-home.png" alt="Aurum homepage with its logo and editorial fashion collage" />
          </a>
        </div>

        <div className="demo-widget-item" aria-hidden={currentDemo !== 1}>
          <Link className="demo-widget-visual demo-widget-visual-character" to="/projects/character-recognition" aria-label="Try the handwriting recognition demo" tabIndex={currentDemo === 1 ? 0 : -1}>
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet="/images/character-demo-prediction.png" />
              <img src="/images/character-demo-prediction.gif" alt="A handwritten 1 being drawn and then recognised by the model" />
            </picture>
          </Link>
        </div>

        <div className="demo-widget-item demo-widget-finance" aria-hidden={currentDemo !== 2}>
          <div className="demo-widget-snaps">
            <a href="/images/finance-price-paths.png" target="_blank" rel="noopener noreferrer" aria-label="View simulated stock price paths at full size" tabIndex={currentDemo === 2 ? 0 : -1}>
              <img src="/images/finance-price-paths.png" alt="Several simulated stock price paths over 180 time steps" />
            </a>
            <a href="/images/finance-price-distribution.png" target="_blank" rel="noopener noreferrer" aria-label="View final stock price distribution at full size" tabIndex={currentDemo === 2 ? 0 : -1}>
              <img src="/images/finance-price-distribution.png" alt="Histogram showing the final stock price distribution" />
            </a>
          </div>
        </div>
        </div>

        <div className="demo-widget-controls">
          {FEATURED_WORK.map(({ name }, index) => (
            <button
              type="button"
              key={name}
              onClick={() => showDemo(index)}
              aria-label={`Show ${name}`}
              aria-pressed={currentDemo === index}
            />
          ))}
        </div>

        <div className={`demo-widget-caption demo-widget-caption-${currentDemo}`}>
          <span className="demo-widget-type">{activeWork.type}</span>
          <h3>
            {activeWork.external ? (
              <a href={activeWork.url} target="_blank" rel="noopener noreferrer">{activeWork.name}</a>
            ) : (
              <Link to={activeWork.url}>{activeWork.name}</Link>
            )}
          </h3>
          <p>{activeWork.description}</p>
        </div>
      </aside>
    </div>
  );
}

export default Menu;
