import { Link } from 'react-router-dom';
import user_info from '../data/user_info.js';
import { trackProjectClick } from '../lib/analytics';

/**
 * Links to project pages, with image, title and a one-line summary.
 * @param {{ slugs: string[], heading: string }} props - which projects, in order
 */
function ProjectCards({ slugs, heading }) {
  const projects = slugs
    .map((slug) => user_info.projects.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <section className="border-t border-hairline py-14">
      <h2 className="font-serif text-[28px] sm:text-[32px] font-normal text-ink">{heading}</h2>
      <ul className={`mt-8 grid grid-cols-1 gap-8 ${projects.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              to={`/project/${project.slug}/`}
              onClick={() => trackProjectClick(project.title, project.slug)}
              className="group block"
            >
              <img
                src={`/${project.image.replace(/\.webp$/, '-600.webp')}`}
                alt=""
                width="600"
                height="400"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[3/2] object-cover rounded-xl border border-hairline"
              />
              <span className="mt-4 block font-serif text-[21px] leading-snug text-ink group-hover:text-clay transition-colors duration-200">
                {project.title}
              </span>
              <span className="mt-1.5 block text-[14.5px] leading-[1.55] text-muted">
                {project.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProjectCards;
