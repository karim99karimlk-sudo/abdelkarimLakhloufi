import { NAV_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-slate-900 px-6 pt-10 pb-6 text-slate-50 md:px-14 md:pt-12 md:pb-8 dark:border-t dark:border-slate-800">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 text-center">
        <div>
          <a href="#home" className="text-2xl font-extrabold text-white no-underline">
            Karim<span className="text-brand">.</span>
          </a>
          <p className="mt-2 mb-0 text-sm text-slate-400">
            Frontend Developer crafting clean, responsive, and user-focused web experiences.
          </p>
          <a
            href="mailto:karim99karimlk@gmail.com"
            className="mt-2 inline-block text-sm font-medium text-brand no-underline transition-opacity duration-200 hover:opacity-80"
          >
            karim99karimlk@gmail.com
          </a>
        </div>

        <ul className="m-0 flex list-none flex-wrap justify-center gap-6 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 no-underline transition-colors duration-200 hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="w-full border-t border-slate-800 pt-5 text-[13px] text-slate-500">
          <p className="m-0">&copy; {new Date().getFullYear()} Karim. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
