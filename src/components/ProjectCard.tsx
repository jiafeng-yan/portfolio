import { useRef } from 'react';
import gsap from 'gsap';
import './ProjectCard.css';
import type { ProjectItem } from '../data/portfolio';

interface Props {
  project: ProjectItem;
  compact: boolean;
  expanded: boolean;
  onToggleDetails: () => void;
}

const LinkIcons = {
  github: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.835 1.305 3.51.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  arxiv: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm3 3h8v2H8V8zm0 4h8v2H8v-2zm0 4h5v2H8v-2z"/>
    </svg>
  ),
  paper: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm4 18H6V4h7v5h5v11z"/>
    </svg>
  ),
  demo: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  )
};

const LinkLabels = {
  github: 'GitHub',
  arxiv: 'arXiv',
  paper: 'Paper',
  demo: 'Demo'
};

export function ProjectCard({ project, compact, expanded, onToggleDetails }: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const tiltTarget = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(hover: none), (max-width: 900px)').matches) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize -1 to 1
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    tiltTarget.current = {
      x: -normY * 1.5, // tilt X (pitch)
      y: normX * 1.5   // tilt Y (yaw)
    };

    gsap.to(card, {
      rotateX: tiltTarget.current.x,
      rotateY: tiltTarget.current.y,
      transformPerspective: 1000,
      duration: 0.25,
      ease: 'power1.out',
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      scale: 1,
      boxShadow: '0 0 0 rgba(44, 40, 37, 0)',
      borderColor: 'rgba(44, 40, 37, 0.10)',
      duration: 0.45,
      ease: 'power2.out'
    });
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(hover: none), (max-width: 900px)').matches) return;

    gsap.to(card, {
      y: -6,
      boxShadow: '0 20px 60px rgba(44, 40, 37, 0.15), 0 0 0 1px rgba(184, 112, 74, 0.1)',
      borderColor: 'rgba(184, 112, 74, 0.35)',
      scale: 1.01,
      duration: 0.35,
      ease: 'power2.out'
    });

    // Animate tech tags with stagger
    const techItems = card.querySelectorAll('.project-card__tech-item');
    gsap.to(techItems, {
      y: -2,
      scale: 1.02,
      duration: 0.25,
      stagger: 0.02,
      ease: 'power2.out'
    });
  };

  return (
    <article
      id={`project-${project.id}`}
      data-project-id={project.id}
      ref={cardRef}
      className="project-card spotlight-card"
      data-cursor-hover
      data-spotlight
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          handleMouseLeave();
        }
      }}
    >
      <div className="project-card__header">
        <div className="project-card__meta">
          {project.venue && (
            <span className="project-card__venue">{project.venue}</span>
          )}
          {project.status && (
            <span className="project-card__status">{project.status}</span>
          )}
        </div>
        <h4 className="project-card__title">{compact ? project.shortTitle : project.title}</h4>
        <p className="project-card__subtitle">{project.subtitle}</p>
      </div>

      <div className="project-card__content">
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__footer">
          {project.links && project.links.length > 0 && (
            <div className="project-card__links">
              {project.links.map((link) => (
                <a
                  key={`${link.type}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-card__link project-card__link--${link.type}`}
                  data-cursor-hover
                  data-magnetic
                >
                  {LinkIcons[link.type]}
                  <span className="project-card__link-label">
                    {project.publication?.primaryUrl === link.url
                      ? project.publication.primaryLinkLabel
                      : LinkLabels[link.type]}
                  </span>
                </a>
              ))}
            </div>
          )}
          {compact && (
            <button
              type="button"
              className="project-card__toggle"
              aria-controls={`project-details-${project.id}`}
              aria-expanded={expanded}
              onClick={onToggleDetails}
            >
              {expanded ? '收起细节' : '展开细节'}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        <div className="project-card__details" id={`project-details-${project.id}`} hidden={compact && !expanded}>
          {project.highlights.length > 0 && (
            <ul className="project-card__highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
          <ul className="project-card__tech">
            {project.technologies.map((tech) => (
              <li key={tech} className="project-card__tech-item">{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
