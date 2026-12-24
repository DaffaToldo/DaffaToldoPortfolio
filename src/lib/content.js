import { marked } from 'marked';

import siteRaw from '../../content/settings/site.json';
import skillsRaw from '../../content/settings/skills.json';
import toolsRaw from '../../content/settings/tools.json';

const projectModules = import.meta.glob('../../content/projects/*.json', {
  eager: true,
  import: 'default',
});
const explorationModules = import.meta.glob('../../content/explorations/*.json', {
  eager: true,
  import: 'default',
});
const experienceModules = import.meta.glob('../../content/experience/*.json', {
  eager: true,
  import: 'default',
});
const educationModules = import.meta.glob('../../content/education/*.json', {
  eager: true,
  import: 'default',
});
const referenceModules = import.meta.glob('../../content/references/*.json', {
  eager: true,
  import: 'default',
});

function slugFromPath(filePath) {
  const base = filePath.split('/').pop() || '';
  return base.replace(/\.json$/i, '');
}

function sortByOrder(items, fallbackKey = 'title') {
  return [...items].sort((a, b) => {
    const ao = typeof a.order === 'number' ? a.order : 999;
    const bo = typeof b.order === 'number' ? b.order : 999;
    if (ao !== bo) return ao - bo;
    return String(a[fallbackKey] || '').localeCompare(String(b[fallbackKey] || ''));
  });
}

function collectEntries(modules, fallbackKey) {
  const list = Object.entries(modules).map(([filePath, value]) => ({
    slug: slugFromPath(filePath),
    ...(value || {}),
  }));
  return sortByOrder(list, fallbackKey);
}

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function renderMarkdown(source) {
  if (!source) return '';
  const html = marked.parse(String(source));
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

export const site = {
  name: 'Daffa Toldo',
  fullName: 'Muhammad Daffa Toldo Dharmawan',
  logo: '/uploads/brand/logo.svg',
  preloaderGreeting: "Hi, I'm Daffa.",
  greeting: "Hey, I'm Daffa Toldo",
  headline: '',
  subtitle: '',
  availability: '',
  showAvailability: true,
  email: '',
  location: 'Jakarta, Indonesia',
  socials: [],
  resumes: [],
  aboutPhoto: '/uploads/profile/daffa-halftone.webp',
  aboutStory: '',
  contactIntro: '',
  footerEyebrow: 'Looking for a designer or QA?',
  footerHeading: "Let's talk about a role or a project.",
  footerNote: '',
  seoTitle: 'Daffa Toldo',
  seoDescription: '',
  ...siteRaw,
};

export const skillGroups = Array.isArray(skillsRaw?.groups) ? skillsRaw.groups : [];

export const toolGroups = Array.isArray(toolsRaw?.groups)
  ? toolsRaw.groups
  : Array.isArray(toolsRaw?.tools)
    ? [{ name: 'Toolkit', tools: toolsRaw.tools }]
    : [];

export const projects = collectEntries(projectModules, 'title').map((item) => ({
  highlights: [],
  tools: [],
  links: [],
  gallery: [],
  ...item,
}));

export const explorations = collectEntries(explorationModules, 'title').map((item) => {
  const rawSlides = Array.isArray(item.images) ? item.images.filter((s) => s && s.image) : [];
  const slides = [];
  const seen = new Set();

  if (item.image) {
    const firstMatch = rawSlides.find((s) => s.image === item.image);
    slides.push({
      image: item.image,
      caption: firstMatch?.caption || item.title || '',
    });
    seen.add(item.image);
  }
  for (const slide of rawSlides) {
    if (!seen.has(slide.image)) {
      slides.push({
        image: slide.image,
        caption: slide.caption || item.title || '',
      });
      seen.add(slide.image);
    }
  }

  return {
    ...item,
    image: item.image || slides[0]?.image || '',
    slides,
  };
});

export const experiences = collectEntries(experienceModules, 'company').map((item) => ({
  bullets: [],
  ...item,
}));

export const educationEntries = collectEntries(educationModules, 'institution').map((item) => ({
  bullets: [],
  ...item,
}));

export const references = collectEntries(referenceModules, 'name').filter(
  (item) => item.quote && item.name,
);

export const WORK_CATEGORIES = [
  { id: 'product', label: 'Product' },
  { id: 'brand', label: 'Brand Identity' },
  { id: 'qa', label: 'Quality Assurance' },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getNextProject(currentSlug) {
  if (!projects.length) return null;
  const current = getProjectBySlug(currentSlug);
  if (!current) return projects[0];
  const sameCategory = projects.filter((p) => p.category === current.category);
  const pool = sameCategory.length > 1 ? sameCategory : projects;
  const idx = pool.findIndex((p) => p.slug === currentSlug);
  return pool[(idx + 1) % pool.length] || null;
}
