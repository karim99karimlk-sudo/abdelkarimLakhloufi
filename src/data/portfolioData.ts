import cineVaultImg from '../assets/cine-vault.jpg';
import nikeEcommerceImg from '../assets/nike-ecommerce.jpg';
import type {
  HighlightItem,
  NavLinkItem,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
];

export const HERO_SOCIALS: { label: string; href: string; icon: 'github' | 'linkedin' | 'email'; external?: boolean }[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/karim99karimlk-sudo',
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:karim99karimlk@gmail.com',
    icon: 'email',
  },
];

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'responsive',
    icon: 'responsive',
    title: 'Responsive Design',
    description:
      'Mobile-first layouts that adapt fluidly to every screen size and device.',
  },
  {
    id: 'architecture',
    icon: 'architecture',
    title: 'Clean Architecture',
    description:
      'Modular, type-safe components built with React, TypeScript, and modern standards.',
  },
  {
    id: 'performance',
    icon: 'performance',
    title: 'Fast & Accessible',
    description:
      'Optimized web vitals, semantic HTML, and keyboard-friendly interactions.',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'HTML5', icon: 'html' },
  { name: 'CSS3', icon: 'css' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
  { name: 'Git', icon: 'git' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nike-store-clone',
    title: 'Nike Store Clone',
    badge: 'E-Commerce',
    description:
      'A sleek Nike e-commerce web app featuring Jordan and Sportswear collections, live product search, favorites, shopping bag, order tracking, and checkout.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    previewVariant: 'default',
    mockupType: 'shop',
    image: nikeEcommerceImg,
    liveUrl: 'https://nike-clone-tan-ten.vercel.app/',
    sourceUrl: '#',
  },
  {
    id: 'cine-vault',
    title: 'CineVault',
    badge: 'Movies & TV',
    description:
      'An IMDb & TMDB-inspired entertainment explorer for discovering trending movies, TV shows, and actors, powered by a public API.',
    tags: ['React', 'Public API', 'TypeScript'],
    previewVariant: 'purple',
    mockupType: 'movies',
    image: cineVaultImg,
    liveUrl: 'https://cine-vault-xi.vercel.app/',
    sourceUrl: '#',
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    badge: 'Frontend UI',
    description:
      'Real-time weather forecast dashboard displaying temperature trends, humidity, and 5-day outlook across cities.',
    tags: ['React', 'REST API', 'Tailwind'],
    previewVariant: 'teal',
    mockupType: 'weather',
    liveUrl: '#',
    sourceUrl: '#',
  },
];
