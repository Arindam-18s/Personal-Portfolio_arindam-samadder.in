import { Fragment, useState } from 'react';
import { featuredProjects, otherWorks } from '../data/projects';
import ProjectThumb from './ProjectThumb';
import './Projects.css';

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

function DeepDive({ project }) {
  return (
    <details className="deep-dive">
      <summary>Engineering deep dive</summary>
      <div className="deep-body">
        <div className="flow" aria-label="Architecture">
          {project.architecture.map((step, i) => (
            <Fragment key={step}>
              {i > 0 && <span className="flow-arrow" aria-hidden="true">→</span>}
              <span className="flow-step">{step}</span>
            </Fragment>
          ))}
        </div>

        <ul className="deep-list">
          {project.engineering.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}.</strong> {text}
            </li>
          ))}
        </ul>

        {project.metrics && (
          <div className="metrics">
            {project.metrics.map(({ value, label }) => (
              <div className="metric" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

function FeaturedCard({ project }) {
  const liveHref = project.liveUrl || undefined;
  const repoHref = project.repoUrl || undefined;

  return (
    <article className={`featured-card${project.highlight ? ' is-highlight' : ''}`}>
      <header className="card-top">
        <span className="pill pill-category">
          <i aria-hidden="true" />
          {project.category}
        </span>
        <span className="pill pill-date">{project.dateCode}</span>
      </header>

      <div className="featured-thumb">
        <ProjectThumb
          title={project.title}
          thumb={project.thumb}
          icon={project.thumb.icon}
          image={project.image}
          variant="large"
        />
        <a
          className="thumb-overlay"
          href={liveHref || repoHref}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <span>
            {liveHref ? 'View live' : 'View code'} <ExternalIcon />
          </span>
        </a>
      </div>

      <div className="featured-body">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-desc">{project.description}</p>

        <ul className="tag-row" aria-label="Tech stack">
          {project.stack.map(({ name, icon: StackIcon, color }) => (
            <li className="tag" key={name}>
              {StackIcon && <StackIcon color={color} size={12} aria-hidden="true" />}
              {name}
            </li>
          ))}
        </ul>

        <div className="card-actions">
          <a
            className={`btn btn-primary${liveHref ? '' : ' is-empty'}`}
            href={liveHref}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!liveHref}
          >
            View live <ExternalIcon />
          </a>
          <a
            className={`btn btn-ghost${repoHref ? '' : ' is-empty'}`}
            href={repoHref}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!repoHref}
          >
            GitHub <ExternalIcon />
          </a>
        </div>

        <DeepDive project={project} />
      </div>
    </article>
  );
}

function OtherCard({ project }) {
  return (
    <li className="other-card">
      <ProjectThumb
        title={project.title}
        thumb={project.thumb}
        icon={project.thumb.icon}
        image={project.image}
        variant="small"
      />
      <div className="other-body">
        <h4 className="card-title-sm">{project.title}</h4>
        <p className="other-summary">{project.summary}</p>
        <ul className="tag-list" aria-label="Tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="other-links">
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            Code <ExternalIcon />
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Demo <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const allTags = ['All', ...new Set(otherWorks.flatMap((p) => p.tags))];
  const shown = filter === 'All' ? otherWorks : otherWorks.filter((p) => p.tags.includes(filter));

  return (
    <div className="projects">
      <p className="projects-intro">
        Start here: <strong>{featuredProjects.length} featured projects</strong>, each with source code
        and an engineering breakdown. More work is listed below, and you can filter it by tech.
      </p>

      <div className="subsection">
        <div className="subsection-head">
          <h3 className="subsection-title">Featured</h3>
        </div>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <FeaturedCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <div className="subsection" id="other-works">
        <div className="subsection-head">
          <h3 className="subsection-title">Other works</h3>
          <span className="subsection-note">
            {shown.length} of {otherWorks.length} shown
          </span>
        </div>

        <div className="filter-row" role="group" aria-label="Filter other works by tag">
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`chip ${filter === tag ? 'active' : ''}`}
              aria-pressed={filter === tag}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <ul className="other-grid">
          {shown.map((project) => (
            <OtherCard key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </div>
  );
}