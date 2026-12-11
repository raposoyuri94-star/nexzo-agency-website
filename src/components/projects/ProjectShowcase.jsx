import { useRef, useState } from 'react';
import { Link } from 'react-router';
import ProjectVisual from './ProjectVisual';

export default function ProjectShowcase({ projects }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  function show(index) {
    const element = track.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({
      left: element.children[index].offsetLeft,
      behavior: reduced ? 'instant' : 'smooth',
    });
  }
  return (
    <div className="hero-work project-showcase" role="region" aria-label="Projetos em destaque">
      <div className="project-showcase-heading">
        <span>Em destaque</span>
        <span aria-live="polite">
          {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>
      <div
        className="project-showcase-track"
        ref={track}
        tabIndex={0}
        aria-label="Percorrer projetos"
        onScroll={() => setActive(Math.round(track.current.scrollLeft / track.current.clientWidth))}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            show(
              Math.max(
                0,
                Math.min(projects.length - 1, active + (event.key === 'ArrowRight' ? 1 : -1)),
              ),
            );
          }
        }}
      >
        {projects.map((project, index) => (
          <Link
            key={project.id}
            className={`hero-showcase-project ${index === 0 ? 'hero-featured-project' : ''}`}
            to={`/projetos/${project.slug}`}
            aria-label={`Conhecer o projeto ${project.name}`}
          >
            <div className="hero-project-preview">
              <ProjectVisual project={project} eager />
            </div>
            <div className="hero-project-caption">
              <strong>{project.name}</strong>
              <span>{project.kind}</span>
            </div>
          </Link>
        ))}
      </div>
      <div
        className="project-showcase-navigation"
        role="group"
        aria-label="Escolher projeto em destaque"
      >
        {projects.map((project, index) => (
          <button
            type="button"
            key={project.id}
            aria-pressed={active === index}
            onClick={() => show(index)}
          >
            <span aria-hidden="true" className="project-showcase-marker" />
            {project.name}
          </button>
        ))}
      </div>
    </div>
  );
}
