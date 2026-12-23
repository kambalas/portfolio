import { Link, useParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import NotFound from './404';
import PageLayout from '../components/PageLayout';
import ProjectCards from '../components/ProjectCards';
import BookCallBand from '../components/BookCallBand';
import user_info from '../data/user_info.js';
import services from '../data/services.js';
import { FiArrowLeft, FiCheck, FiExternalLink, FiGithub, FiSmartphone } from 'react-icons/fi';
import { trackProjectLink, trackBackToProjects } from '../lib/analytics';
import { useScrollDepth } from '../hooks/useScrollDepth';
import { usePageEngagement } from '../hooks/usePageEngagement';
import { useInteractionQuality } from '../hooks/useInteractionQuality';

// Intrinsic pixel sizes of the project screenshots. Reserving the space up
// front prevents the layout from jumping while the image loads. New images
// default to 1200x676 (the common 16:9-ish export size used here).
const IMAGE_DIMENSIONS = {
  'projects/business-website.webp': { width: 1200, height: 730 },
  'projects/chatbot.webp': { width: 1200, height: 800 },
  'projects/bonder.webp': { width: 1200, height: 800 },
  'projects/trimata.webp': { width: 1200, height: 800 },
};
const DEFAULT_DIMENSIONS = { width: 1200, height: 676 };

const sectionHeading = 'font-serif text-[24px] font-normal text-ink mb-4';
const secondaryButton =
  'inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-ink ' +
  'hover:border-clay hover:text-clay font-semibold text-sm transition-colors duration-200';

function ProjectActions({ project }) {
  const track = (kind, url) => () => trackProjectLink(kind, project.title, url, 'project_detail');
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={track('demo', project.link)}
          className="inline-flex items-center gap-2 rounded-full bg-clay hover:bg-clay-hover px-6 py-3 text-clayink font-semibold text-sm transition-colors duration-200"
        >
          <FiExternalLink aria-hidden="true" />
          {project.linkLabel || 'Live demo'}
        </a>
      )}
      {project.appStore && (
        <a href={project.appStore} target="_blank" rel="noopener noreferrer" onClick={track('app_store', project.appStore)} className={secondaryButton}>
          <FiSmartphone aria-hidden="true" />
          iOS app on the App Store
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={track('github', project.github)} className={secondaryButton}>
          <FiGithub aria-hidden="true" />
          View on GitHub
        </a>
      )}
    </div>
  );
}

function ProjectStats({ stats }) {
  return (
    <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col">
          <dt className="order-2 mt-1.5 text-[13px] text-muted">{stat.label}</dt>
          <dd className="font-serif text-[34px] leading-none text-clay">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const project = user_info.projects.find((p) => p.slug === slug);

  // Hooks must run before the not-found early return below.
  const maxScrollRef = useScrollDepth(slug);
  const currentSectionRef = useRef(`project:${slug}`);
  currentSectionRef.current = `project:${slug}`;
  usePageEngagement({ maxScrollRef, currentSectionRef, resetKey: slug });
  useInteractionQuality(currentSectionRef);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) return <NotFound />;

  const technologies = project.technologies.split(',').map((t) => t.trim());
  const service = services.find((item) => item.slug === project.service);
  const image = IMAGE_DIMENSIONS[project.image] || DEFAULT_DIMENSIONS;

  return (
    <PageLayout>
      <div className="wrap">
        <a
          href="/#projects"
          onClick={trackBackToProjects}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-clay transition-colors duration-200"
        >
          <FiArrowLeft className="text-base" aria-hidden="true" />
          All projects
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14 pt-8 pb-14">
          {/* The intro sits above the image on phones and beside it on desktop */}
          <div>
            <h1 className="font-serif text-[34px] sm:text-[44px] font-normal leading-tight text-ink">
              {project.title}
            </h1>
            <p className="mt-5 text-[17px] leading-[1.7] text-muted">
              {project.details || project.description}
            </p>
            {service && (
              <p className="mt-5 text-[16px] text-muted">
                I take on work like this:{' '}
                <Link
                  to={`/services/${service.slug}/`}
                  className="font-semibold text-clay underline underline-offset-4 hover:text-ink transition-colors duration-200"
                >
                  {service.title}
                </Link>
                .
              </p>
            )}
            {project.stats && <ProjectStats stats={project.stats} />}
          </div>

          <div>
            <img
              src={`/${project.image}`}
              alt={project.imageAlt}
              width={image.width}
              height={image.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto rounded-2xl border border-hairline"
            />
            <ProjectActions project={project} />
          </div>

          <section>
            <h2 className={sectionHeading}>What I built</h2>
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-muted">
                  <FiCheck className="flex-shrink-0 mt-1 text-clay" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-10">
            <section>
              <h2 className={sectionHeading}>What it is for</h2>
              <dl className="space-y-4">
                {project.useCases.map((useCase) => (
                  <div key={useCase.title}>
                    <dt className="text-[15.5px] font-bold text-ink">{useCase.title}</dt>
                    <dd className="mt-0.5 text-[14.5px] leading-[1.6] text-muted">{useCase.description}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className={sectionHeading}>Technologies</h2>
              <ul className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <li
                    key={technology}
                    className="py-1.5 px-3 rounded-full text-xs font-semibold text-clay"
                    style={{ background: 'color-mix(in srgb, var(--clay) 12%, transparent)' }}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <ProjectCards slugs={project.related} heading="Related projects" />
        <BookCallBand
          heading="Need something like this?"
          text="Tell me what you are making. I will tell you how I would build it."
          location={`project_${project.slug}`}
        />
      </div>
    </PageLayout>
  );
}

export default ProjectDetails;
