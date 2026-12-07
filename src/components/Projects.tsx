import { PROJECTS } from '../data/portfolioData';
import type { ProjectMockupType, ProjectPreviewVariant } from '../types/portfolio';

function ProjectMockup({ type }: { type: ProjectMockupType }) {
  switch (type) {
    case 'shop':
      return (
        <div className="flex-1 p-3">
          <div className="mb-2.5 h-6 rounded-md bg-gradient-to-r from-sky-200 to-sky-100" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-[50px] rounded-md bg-slate-100" />
            <div className="h-[50px] rounded-md bg-slate-100" />
            <div className="h-[50px] rounded-md bg-slate-100" />
          </div>
        </div>
      );
    case 'movies':
      return (
        <div className="flex flex-1 flex-col gap-2 bg-slate-900 p-2.5">
          <div className="h-4 w-2/3 rounded-full bg-slate-700" />
          <div className="grid flex-1 grid-cols-4 gap-1.5">
            <div className="rounded bg-gradient-to-b from-indigo-500 to-purple-700" />
            <div className="rounded bg-gradient-to-b from-amber-500 to-rose-600" />
            <div className="rounded bg-gradient-to-b from-cyan-500 to-blue-700" />
            <div className="rounded bg-gradient-to-b from-emerald-500 to-teal-700" />
          </div>
        </div>
      );
    case 'weather':
      return (
        <div className="flex flex-1 items-center gap-3.5 p-3">
          <div className="h-[52px] w-[52px] shrink-0 rounded-full bg-gradient-to-br from-sky-400 to-sky-600" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="h-3 rounded-full bg-slate-200" />
            <div className="h-3 rounded-full bg-slate-200" />
            <div className="h-3 rounded-full bg-slate-200" />
          </div>
        </div>
      );
  }
}

const PREVIEW_GRADIENT: Record<ProjectPreviewVariant, string> = {
  default: 'bg-gradient-to-br from-brand to-[#0066cc]',
  purple: 'bg-gradient-to-br from-indigo-500 to-indigo-700',
  teal: 'bg-gradient-to-br from-sky-500 to-teal-600',
};

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-white px-6 py-15 text-center md:px-14 md:py-22 dark:bg-slate-900"
    >
      <div className="mb-12 text-center">
        <span className="mb-3 inline-block rounded-full bg-brand/12 px-3.5 py-1.5 text-[13px] font-bold tracking-wider text-brand uppercase">
          Portfolio
        </span>
        <h2 className="m-0 text-[28px] font-bold text-gray-900 md:text-4xl dark:text-slate-50">
          Featured Projects
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 md:grid-cols-[repeat(auto-fit,minmax(310px,1fr))] md:gap-8">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition duration-250 hover:-translate-y-1.5 hover:border-brand hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
          >
            <div
              className={`relative flex h-[190px] items-center justify-center overflow-hidden ${
                project.image ? 'bg-black' : `p-5 ${PREVIEW_GRADIENT[project.previewVariant]}`
              }`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-[130px] w-[88%] flex-col overflow-hidden rounded-[10px] bg-white/95 shadow-lg">
                  <div className="flex h-[22px] items-center gap-[5px] border-b border-slate-200 bg-slate-100 px-2.5">
                    <span className="h-[7px] w-[7px] rounded-full bg-red-400" />
                    <span className="h-[7px] w-[7px] rounded-full bg-amber-400" />
                    <span className="h-[7px] w-[7px] rounded-full bg-emerald-400" />
                  </div>
                  <ProjectMockup type={project.mockupType} />
                </div>
              )}
              <span className="absolute bottom-3 left-4 rounded-full bg-slate-900/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                {project.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="mt-0 mb-2.5 text-[21px] font-bold text-gray-900 dark:text-slate-50">
                {project.title}
              </h3>
              <p className="mt-0 mb-5 flex-1 text-[15px] leading-relaxed text-gray-600 dark:text-slate-400">
                {project.description}
              </p>
              <div className="mb-5.5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-brand/12 px-2.5 py-1 text-xs font-semibold text-brand"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.liveUrl}
                  {...(project.liveUrl.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex items-center justify-center rounded-[10px] border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand-dark hover:bg-brand-dark"
                >
                  Live Demo
                </a>
                <a
                  href={project.sourceUrl}
                  {...(project.sourceUrl.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex items-center justify-center rounded-[10px] border border-gray-200 bg-transparent px-4 py-2 text-sm font-semibold text-gray-900 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-50 dark:hover:border-brand dark:hover:text-brand"
                >
                  Source Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
