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

export function parseMarkdownSections(source) {
  if (!source) return [];
  const lines = String(source).split(/\r?\n/);
  const sections = [];
  let current = null;

  for (const line of lines) {
    const match = line.match(/^##\s+(.+)$/);
    if (match) {
      if (current && current.lines.join('\n').trim()) {
        sections.push({
          heading: current.heading,
          html: renderMarkdown(current.lines.join('\n')),
        });
      }
      current = { heading: match[1].trim(), lines: [] };
    } else {
      if (!current) {
        current = { heading: '', lines: [] };
      }
      current.lines.push(line);
    }
  }

  if (current && current.lines.join('\n').trim()) {
    sections.push({
      heading: current.heading,
      html: renderMarkdown(current.lines.join('\n')),
    });
  }

  return sections;
}

export function isVideoAsset(src = '') {
  const clean = String(src).split('?')[0].split('#')[0].toLowerCase();
  return /\.(mp4|webm|mov|m4v|ogg)$/i.test(clean);
}

export function normalizeYearLabel(year = '') {
  return String(year || '')
    .replace(/\s*[\u2013\u2014-]\s*/g, ' - ')
    .trim();
}

export function groupProjectsByYear(items = []) {
  const groups = [];
  const map = new Map();

  for (const project of items) {
    const label = normalizeYearLabel(project.year) || 'Selected';
    if (!map.has(label)) {
      const group = { year: label, items: [] };
      map.set(label, group);
      groups.push(group);
    }
    map.get(label).items.push(project);
  }

  return groups;
}

export const site = {
  name: 'Daffa Toldo',
  fullName: 'Muhammad Daffa Toldo Dharmawan',
  logo: '/uploads/brand/logo.svg',
  avatar: '/uploads/profile/daffa-avatar.webp',
  preloaderGreeting: "Hi, I'm Daffa Toldo",
  greeting: "Hawoo, I'm Daffa Toldo.",
  headline: '',
  subtitle: '',
  availability: '',
  showAvailability: true,
  email: '',
  location: 'Surabaya, Indonesia',
  socials: [],
  resumes: [],
  aboutPhoto: '/uploads/profile/daffa-halftone.webp',
  aboutMedia: [],
  aboutStory: '',
  contactIntro: '',
  footerEyebrow: 'Looking for a designer or QA?',
  footerHeading: "Let's talk about a role or a project.",
  footerNote: '',
  seoTitle: 'Daffa Toldo',
  seoDescription: '',
  ...siteRaw,
};

export const aboutMediaItems = Array.isArray(site.aboutMedia)
  ? site.aboutMedia.filter((item) => item && item.file).slice(0, 5)
  : [];

export const skillGroups = Array.isArray(skillsRaw?.groups) ? skillsRaw.groups : [];

export const allSkills = skillGroups.flatMap((group) =>
  Array.isArray(group?.items) ? group.items : [],
);

export const toolGroups = Array.isArray(toolsRaw?.groups)
  ? toolsRaw.groups
  : Array.isArray(toolsRaw?.tools)
    ? [{ name: 'Toolkit', tools: toolsRaw.tools }]
    : [];

export const allTools = toolGroups.flatMap((group) =>
  Array.isArray(group?.tools) ? group.tools : [],
);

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
  { id: 'product', label: 'Product Design' },
  { id: 'exploration', label: 'UI Exploration' },
  { id: 'brand', label: 'Brand Identity' },
  { id: 'qa', label: 'Quality Assurance' },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getOtherProjects(currentSlug) {
  return projects.filter((p) => p.slug !== currentSlug);
}

export function formatProjectDisplayTitle(project) {
  if (!project) return '';
  const title = String(project.title || '').trim();
  const client = String(project.client || '').trim();
  if (!client) return title;
  if (title.toLowerCase().startsWith(client.toLowerCase())) {
    return title
      .replace(/^([^,:]+),\s*a\s+/i, '$1 - ')
      .replace(/^([^:]+):\s+/i, '$1 - ');
  }
  if (/sanbercode/i.test(client)) {
    return title;
  }
  return `${client} - ${title}`;
}
