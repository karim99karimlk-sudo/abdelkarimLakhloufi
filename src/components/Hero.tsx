import profileImg from '../assets/my-img.jpeg';
import { HERO_SOCIALS } from '../data/portfolioData';
import { SocialIcon } from './Icons';

export function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-80px)] flex-col-reverse items-center justify-center gap-8 bg-slate-50 px-6 py-12 text-center md:flex-row md:justify-between md:gap-12 md:px-14 md:py-18 md:text-left dark:bg-slate-800"
    >
      <div className="max-w-[620px] flex-1">
        <span className="mb-4 inline-block rounded-full bg-brand/12 px-3.5 py-1.5 text-[13px] font-bold text-brand">
          Frontend Developer
        </span>
        <h1 className="mt-0 mb-4.5 text-4xl leading-[1.15] font-extrabold text-gray-900 md:text-[52px] dark:text-slate-50">
          Hi there! I&apos;m <span className="text-brand">Karim</span>.
        </h1>
        <p className="mt-0 mb-8 text-lg leading-relaxed text-gray-600 dark:text-slate-400">
          I&apos;m a frontend developer passionate about creating engaging user experiences. I
          specialize in building responsive, fast, and accessible web applications with modern web
          technologies.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-3.5 md:justify-start">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-[10px] border border-brand bg-brand px-5.5 py-3 text-[15px] font-semibold text-white no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand-dark hover:bg-brand-dark"
          >
            View My Work
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-[10px] border border-gray-200 bg-transparent px-5.5 py-3 text-[15px] font-semibold text-gray-900 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-50 dark:hover:border-brand dark:hover:text-brand"
          >
            About Me
          </a>
        </div>
        <div className="flex items-center justify-center gap-3.5 md:justify-start">
          {HERO_SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-gray-200 bg-white text-gray-900 transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:hover:border-brand dark:hover:text-brand"
              {...(social.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <SocialIcon name={social.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className="flex w-full justify-center md:flex-[0_1_380px]">
        <img
          src={profileImg}
          alt="Karim"
          className="h-auto w-full max-w-[260px] rounded-2xl border-4 border-white object-cover shadow-xl md:max-w-[380px] dark:border-slate-700"
        />
      </div>
    </section>
  );
}
