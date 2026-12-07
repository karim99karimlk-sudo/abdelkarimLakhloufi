export type Theme = 'light' | 'dark';

export interface NavLinkItem {
  label: string;
  href: string;
}

export type HighlightIconName = 'responsive' | 'architecture' | 'performance';

export interface HighlightItem {
  id: string;
  icon: HighlightIconName;
  title: string;
  description: string;
}

export type SkillIconName =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'typescript'
  | 'tailwind'
  | 'git';

export interface SkillItem {
  name: string;
  icon: SkillIconName;
}

export type ProjectPreviewVariant = 'default' | 'purple' | 'teal';
export type ProjectMockupType = 'shop' | 'movies' | 'weather';

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  tags: string[];
  previewVariant: ProjectPreviewVariant;
  mockupType: ProjectMockupType;
  image?: string;
  liveUrl: string;
  sourceUrl: string;
}

export type SocialIconName = 'github' | 'linkedin' | 'email';
