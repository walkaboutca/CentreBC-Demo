import { getEntry, getCollection } from 'astro:content';

function must<T>(e: T | undefined, what: string): T {
  if (!e) throw new Error(`Missing required content: ${what}`);
  return e;
}

export const getSettings = async () => must(await getEntry('settings', 'settings'), 'site/settings.yaml').data;
export const getApps = async () => must(await getEntry('applications', 'applications'), 'site/applications.yaml').data;
export const getCompliance = async () => must(await getEntry('compliance', 'compliance'), 'compliance/compliance.yaml').data;
export const getHome = async () => must(await getEntry('home', 'home'), 'pages/home.yaml').data;

export async function getPage(id: string) {
  const e = await getEntry('pages', id);
  if (!e) throw new Error(`Missing required page: pages/${id}.md`);
  return e;
}

export async function getTeam() {
  return (await getCollection('team')).sort((a, b) => a.data.order - b.data.order);
}

export async function getNews() {
  return (await getCollection('news')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

export const isExternal = (href: string) => /^https?:\/\//.test(href);
