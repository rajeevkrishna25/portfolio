// Machine-readable views of the portfolio, generated at build time from the same sources as the
// human site (src/site.ts + the projects collection), so the two can never drift apart.
// Used by /llms.txt, /llms-full.txt, /portfolio.json and the /machine page.
import { getCollection } from 'astro:content';
import { site } from '../site';

export const machineRoutes = {
  index: '/llms.txt',
  markdown: '/llms-full.txt',
  json: '/portfolio.json',
  page: '/machine/',
} as const;

const email = site.links.email.replace('mailto:', '');
const abs = (path: string) => new URL(path, site.url).href;

async function projects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

/** Full portfolio as Markdown, including every case study (/llms-full.txt). */
export async function portfolioMarkdown(): Promise<string> {
  const all = await projects();
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Role: ${site.role}`,
    `- Location: ${site.location}`,
    `- Also known as: ${site.alias}`,
    `- Website: ${site.url}`,
    '',
    '## About',
    '',
    site.intro,
    '',
    ...site.about.flatMap((p) => [p, '']),
    `How I work: ${site.traits.join(', ')}.`,
    '',
    '## Now',
    '',
    ...site.now.map((n) => `- ${n.label}: ${n.text}`),
    '',
    '## Experience',
    '',
    ...site.experience.flatMap((e) => [
      `### ${e.title}, ${e.company}`,
      '',
      `- Dates: ${e.dates}`,
      `- Summary: ${e.summary}`,
      `- Stack: ${e.stack.join(', ')}`,
      '',
      ...e.highlights.map((h) => `- ${h}`),
      '',
    ]),
    '## Projects',
    '',
  ];
  for (const p of all) {
    const d = p.data;
    lines.push(
      `### ${d.name}`,
      '',
      `> ${d.description}`,
      '',
      `- Category: ${d.category}`,
      ...(d.year ? [`- Year: ${d.year}`] : []),
      ...(d.wip ? ['- Status: in progress'] : []),
      `- Skills: ${d.skills.join(', ')}`,
      `- Case study: ${abs(`/projects/${p.id}/`)}`,
      ...(d.live ? [`- Live: ${d.live}`] : []),
      ...(d.source ? [`- Source: ${d.source}`] : []),
      '',
      // Demote the case study's own headings so they nest under the project heading.
      ...(p.body ?? '').trim().split('\n').map((l) => (/^#{1,4} /.test(l) ? `##${l}` : l)),
      '',
    );
  }
  lines.push(
    '## Skills',
    '',
    site.knowsAbout.join(', '),
    '',
    '## Gear',
    '',
    ...site.gear.map((g) => `- ${g.kind}: ${g.name}`),
    '',
    '## Credits',
    '',
    ...site.credits.map((c) => ('href' in c ? `- [${c.name}](${c.href}): ${c.what}` : `- ${c.name}: ${c.what}`)),
    '',
    '## Contact',
    '',
    `- Email: ${email}`,
    `- GitHub: ${site.links.github}`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- X: ${site.links.x}`,
    `- Book a call: ${site.links.calendly}`,
    '',
    '## Machine-readable',
    '',
    `- Summary: ${abs(machineRoutes.index)}`,
    `- Full Markdown: ${abs(machineRoutes.markdown)}`,
    `- JSON: ${abs(machineRoutes.json)}`,
    `- Sitemap: ${abs('/sitemap-index.xml')}`,
    '',
  );
  return lines.join('\n');
}

/** Structured portfolio (/portfolio.json). Pretty-printed so it reads well in a browser too. */
export async function portfolioJson(): Promise<string> {
  const all = await projects();
  const data = {
    version: '1.0',
    generatedFor: 'humans-and-agents',
    name: site.name,
    alternateNames: [site.alias],
    role: site.role,
    location: site.location,
    site: site.url,
    description: site.description,
    intro: site.intro,
    about: site.about,
    traits: site.traits,
    now: Object.fromEntries(site.now.map((n) => [n.label.toLowerCase(), n.text])),
    skills: site.knowsAbout,
    headline: site.headline.map((h) => h.text).join(''),
    gear: site.gear.map(({ kind, name }) => ({ kind, name })),
    credits: site.credits,
    contact: {
      email,
      github: site.links.github,
      linkedin: site.links.linkedin,
      x: site.links.x,
      calendly: site.links.calendly,
    },
    experience: site.experience.map((e) => ({
      company: e.company,
      title: e.title,
      dates: e.dates,
      summary: e.summary,
      stack: e.stack,
      highlights: e.highlights,
    })),
    projects: all.map((p) => ({
      name: p.data.name,
      slug: p.id,
      url: abs(`/projects/${p.id}/`),
      description: p.data.description,
      ...(p.data.tagline ? { tagline: p.data.tagline } : {}),
      category: p.data.category,
      year: p.data.year ?? null,
      status: p.data.wip ? 'in-progress' : 'shipped',
      featured: p.data.featured,
      skills: p.data.skills,
      links: { live: p.data.live ?? null, source: p.data.source ?? null },
    })),
    machineRoutes: Object.fromEntries(Object.entries(machineRoutes).map(([k, v]) => [k, abs(v)])),
  };
  return JSON.stringify(data, null, 2) + '\n';
}

/** Short index (/llms.txt), per llmstxt.org: title, summary, then link lists. */
export async function llmsIndex(): Promise<string> {
  const all = await projects();
  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    site.intro,
    '',
    '## Full portfolio',
    `- [Full Markdown](${abs(machineRoutes.markdown)}): everything on the site, including case studies`,
    `- [JSON](${abs(machineRoutes.json)}): structured profile, experience and projects`,
    `- [Machine view](${abs(machineRoutes.page)}): the same content, browser-friendly`,
    '',
    '## Projects',
    ...all.map((p) => `- [${p.data.name}](${abs(`/projects/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Experience',
    ...site.experience.map((e) => `- ${e.title}, ${e.company} (${e.dates}): ${e.summary}`),
    '',
    '## Contact',
    `- Email: ${email}`,
    `- [GitHub](${site.links.github})`,
    `- [LinkedIn](${site.links.linkedin})`,
    `- [Book a call](${site.links.calendly})`,
    '',
    '## Optional',
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    `- [Home](${site.url}/)`,
    '',
  ].join('\n');
}

// ---------- Build-time syntax highlighting for the /machine viewer (no client JS, no libraries) ----------

export type Token = { text: string; kind?: 'h' | 'q' | 'p' | 'k' | 'u' | 's' | 'n' };

const LINK = /\[([^\]]+)\]\(([^)]+)\)|(https?:\/\/\S+)/g;

function inline(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    if (m[3]) out.push({ text: m[3], kind: 'u' });
    else out.push({ text: '[', kind: 'p' }, { text: m[1] }, { text: '](', kind: 'p' }, { text: m[2], kind: 'u' }, { text: ')', kind: 'p' });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

export function highlightMarkdown(source: string): Token[][] {
  return source.replace(/\n$/, '').split('\n').map((line) => {
    if (/^#{1,6} /.test(line)) return [{ text: line, kind: 'h' }];
    if (line.startsWith('> ')) return [{ text: '> ', kind: 'p' }, { text: line.slice(2), kind: 'q' }];
    const item = line.match(/^(\s*[-*] )(?:([A-Za-z][\w .]{0,24}): )?(.*)$/);
    if (item) {
      return [
        { text: item[1], kind: 'p' },
        ...(item[2] ? [{ text: `${item[2]}: `, kind: 'k' as const }] : []),
        ...inline(item[3]),
      ];
    }
    return inline(line);
  });
}

const JSON_TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?|true|false|null)|([{}[\],])/g;

export function highlightJson(source: string): Token[][] {
  return source.replace(/\n$/, '').split('\n').map((line) => {
    const out: Token[] = [];
    let last = 0;
    for (const m of line.matchAll(JSON_TOKEN)) {
      if (m.index! > last) out.push({ text: line.slice(last, m.index) });
      if (m[1] && m[2]) out.push({ text: m[1], kind: 'k' }, { text: m[2], kind: 'p' });
      else if (m[1]) out.push({ text: m[1], kind: /^"https?:/.test(m[1]) ? 'u' : 's' });
      else if (m[3]) out.push({ text: m[3], kind: 'n' });
      else out.push({ text: m[4], kind: 'p' });
      last = m.index! + m[0].length;
    }
    if (last < line.length) out.push({ text: line.slice(last) });
    return out;
  });
}
