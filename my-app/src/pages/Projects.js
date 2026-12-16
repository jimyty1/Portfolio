import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';
import '../css/Page.css';

const projects = [
  {
    number: '01',
    name: 'PhysLab',
    description: 'A full-stack educational physics lab for experimenting with gravity, friction, and collisions in interactive simulations. Built as my final-year university project.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    url: 'https://github.com/jimyty1/Final-Year-Project',
  },
  {
    number: '02',
    name: 'Handwritten Character Recognition',
    description: 'A character recognition model trained on handwritten images, paired with a drawing interface for trying predictions on a 128 × 128 canvas.',
    tags: ['Python', 'PyTorch', 'Computer Vision'],
    url: 'https://github.com/jimyty1/NIST-Model',
    demoUrl: '/projects/character-recognition',
  },
  {
    number: '03',
    name: 'Aurum',
    description: 'A commissioned React front-end proof of concept for a fashion brand, with an image-led storefront and routes for shopping, auctions, and editorial content.',
    tags: ['React', 'Front End', 'Commissioned'],
    url: 'https://aurum-snowy-seven.vercel.app/',
    actionLabel: 'View site',
  },
  {
    number: '04',
    name: 'LLM Research',
    description: 'A hands-on exploration of language models, from tokenisation to GPT-2 components and fine-tuning, following Building a Large Language Model (From Scratch).',
    tags: ['Python', 'PyTorch', 'NLP'],
    url: 'https://github.com/jimyty1/LLMResearch',
  },
  {
    number: '05',
    name: 'Algorithm Visualizer',
    description: 'An educational project for exploring sorting algorithms through visualisation. The algorithms are written in C, with a TypeScript front end to make their steps easier to follow.',
    tags: ['C', 'TypeScript', 'Algorithms'],
    url: 'https://github.com/jimyty1/AlgoVisualizer',
  },
  {
    number: '06',
    name: 'LNG Price Discovery',
    description: 'Ongoing research into how physical gas market tightness may change price transmission between Henry Hub, TTF, and JKM.',
    tags: ['Energy Markets', 'Research', 'Data Analysis'],
    url: 'https://github.com/jimyty1/natural-gas-term-structure',
  },
  {
    number: '07',
    name: 'Financial Modelling',
    description: 'An option pricing notebook comparing Black–Scholes, binomial trees, and Monte Carlo simulations, with plots of simulated price paths.',
    tags: ['Python', 'Monte Carlo', 'Finance'],
    url: 'https://github.com/jimyty1/Computational-Finance',
  },
  {
    number: '08',
    name: 'Conformal Prediction',
    description: 'A machine learning notebook experimenting with distance measures and conformal prediction to explore prediction uncertainty.',
    tags: ['Python', 'Machine Learning', 'Notebooks'],
    url: 'https://github.com/jimyty1/MachineLearning',
  },
];

function Projects({ fillColor, onCycleFillColor }) {
  return (
    <main className="content-page">
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} className="page-eye" />
      <nav className="page-nav" aria-label="Page navigation">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="page-heading">
        <p className="eyebrow">Selected work</p>
        <h1>Projects<span className="heading-dot">.</span></h1>
        <p className="page-lead">Things I’ve built to learn, experiment, and make technical ideas tangible.</p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.url}>
            <span className="project-number">{project.number}</span>
            <div>
              <h2><a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a></h2>
              <p>{project.description}</p>
              <ul className="project-tags" aria-label={`${project.name} technologies`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            <div className="project-actions">
              {project.demoUrl && <Link className="project-demo-link" to={project.demoUrl}>Try demo</Link>}
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={project.actionLabel ? `View ${project.name} site` : `View ${project.name} on GitHub`}>
                {project.actionLabel || 'View code'}
              </a>
            </div>
          </article>
        ))}
      </div>

      <a className="more-projects" href="https://github.com/jimyty1?tab=repositories" target="_blank" rel="noopener noreferrer">
        More on GitHub
      </a>
    </main>
  );
}

export default Projects;
