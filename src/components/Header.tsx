import { useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';
import type { Theme } from '../types/portfolio';
import { MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 flex min-h-20 w-full items-center justify-between bg-brand/95 px-6 text-white shadow-md backdrop-blur-md md:px-14 dark:bg-slate-900/95">
      <div>
        <a
          href="#home"
          onClick={closeMenu}
          className="text-[26px] font-extrabold tracking-tight text-white no-underline"
        >
          Karim<span className="text-[#ffe600]">.</span>
        </a>
      </div>

      <nav
        className={`${
          menuOpen ? 'block' : 'hidden'
        } absolute top-20 left-0 z-10 w-full border-t border-white/20 bg-brand/95 px-6 pt-4 pb-6 backdrop-blur-md md:static md:block md:w-auto md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none dark:bg-slate-900/95 md:dark:bg-transparent`}
      >
        <ul className="m-0 flex list-none flex-col items-start gap-4 p-0 md:flex-row md:items-center md:gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="w-full md:w-auto">
              <a
                href={link.href}
                onClick={closeMenu}
                className="block py-2 text-[15px] font-semibold text-white no-underline transition-opacity duration-200 hover:opacity-80 md:py-0"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title="Toggle theme"
          className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-[10px] border border-white/30 bg-white/15 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/25"
        >
          <MoonIcon className="h-[19px] w-[19px] dark:hidden" />
          <SunIcon className="hidden h-[19px] w-[19px] dark:block" />
        </button>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-5 w-7 cursor-pointer flex-col justify-between border-0 bg-transparent p-0 md:hidden"
        >
          <span
            className={`block h-[3px] w-full rounded-xs bg-white transition duration-300 ${
              menuOpen ? 'translate-y-[8.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[3px] w-full rounded-xs bg-white transition duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-[3px] w-full rounded-xs bg-white transition duration-300 ${
              menuOpen ? '-translate-y-[8.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>
    </header>
  );
}
