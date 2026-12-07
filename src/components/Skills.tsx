import { SKILLS } from '../data/portfolioData';
import { SkillIcon } from './Icons';

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-50 px-6 py-15 text-center md:px-14 md:py-22 dark:bg-slate-800"
    >
      <div className="mb-12 text-center">
        <span className="mb-3 inline-block rounded-full bg-brand/12 px-3.5 py-1.5 text-[13px] font-bold tracking-wider text-brand uppercase">
          Tech Stack
        </span>
        <h2 className="m-0 text-[28px] font-bold text-gray-900 md:text-4xl dark:text-slate-50">
          My Skills
        </h2>
      </div>

      <ul className="mx-auto grid max-w-[1000px] list-none grid-cols-[repeat(auto-fit,minmax(135px,1fr))] gap-4 p-0 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] md:gap-6">
        {SKILLS.map((skill) => (
          <li
            key={skill.name}
            className="flex flex-col items-center justify-center gap-4 rounded-[14px] border border-gray-200 bg-white px-5 py-7 text-[17px] font-semibold text-gray-900 shadow-sm transition duration-250 hover:-translate-y-1.5 hover:border-brand hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          >
            <SkillIcon name={skill.icon} />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
