import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import { HighlightIcon } from './Icons';

export function About() {
  return (
    <section id="about" className="bg-white px-6 py-15 md:px-14 md:py-22 dark:bg-slate-900">
      <div className="mb-12 text-center">
        <span className="mb-3 inline-block rounded-full bg-brand/12 px-3.5 py-1.5 text-[13px] font-bold tracking-wider text-brand uppercase">
          Get To Know Me
        </span>
        <h2 className="m-0 text-[28px] font-bold text-gray-900 md:text-4xl dark:text-slate-50">
          About Me
        </h2>
      </div>

      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto mb-12 max-w-[760px] text-center">
          <p className="mt-0 mb-4 text-[17px] leading-[1.75] text-gray-600 dark:text-slate-400">
            I&apos;m a dedicated frontend developer who loves turning complex problems into simple,
            beautiful, and intuitive interfaces. I focus on writing clean, maintainable code and
            crafting seamless user journeys across desktop and mobile devices.
          </p>
          <p className="mt-0 mb-4 text-[17px] leading-[1.75] text-gray-600 dark:text-slate-400">
            Whether building interactive single-page applications in{' '}
            <strong className="text-gray-900 dark:text-slate-100">React</strong> and{' '}
            <strong className="text-gray-900 dark:text-slate-100">TypeScript</strong> or designing
            pixel-perfect responsive layouts with modern{' '}
            <strong className="text-gray-900 dark:text-slate-100">CSS</strong>, I always prioritize
            performance, accessibility, and user delight.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="rounded-[14px] border border-gray-200 bg-slate-50 p-7 text-left transition duration-250 hover:-translate-y-1 hover:border-brand dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mb-4.5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/12 text-brand">
                <HighlightIcon name={item.icon} />
              </div>
              <h3 className="mt-0 mb-2.5 text-xl font-bold text-gray-900 dark:text-slate-50">
                {item.title}
              </h3>
              <p className="m-0 text-[15px] leading-relaxed text-gray-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
