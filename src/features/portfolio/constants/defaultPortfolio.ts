import type { PortfolioData } from '../../../shared/types/portfolio';

export const STORAGE_KEY = 'student-portfolio-v1';

export const defaultPortfolioData: PortfolioData = {
  fullName: 'Your name',
  headline: 'Your short tagline',
  bio: 'Write a short bio. This portfolio page uses almost no default styling—add your own CSS in portfolio.css.',
  email: 'you@example.com',
  links: [
    { id: '1', label: 'GitHub', url: 'https://github.com' },
    { id: '2', label: 'LinkedIn', url: 'https://linkedin.com' },
  ],
  skills: ['React', 'TypeScript', 'CSS'],
  projects: [
    {
      id: '1',
      title: 'Sample project',
      description: 'Describe what you built and what you learned.',
      url: 'https://example.com',
    },
  ],
};
