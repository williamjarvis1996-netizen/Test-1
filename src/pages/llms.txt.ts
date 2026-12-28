// A plain-text summary of the site for AI assistants and other readers that prefer text to pages (llmstxt.org).
// Built from the same data as the pages, so it stays in step with them.
import type { APIRoute } from 'astro';
import { projects, categories } from '../content/projects';
import { person, sameAs, siteUrl } from '../content/person';

const order: (keyof typeof categories)[] = ['branded', 'film', 'tv', 'other'];

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Will Jarvis',
    '',
    `> ${person.description} He works at RD Content and also writes for film, television and theatre.`,
    '',
    'Also known as William Jarvis. Based in London, United Kingdom.',
    '',
    '## Pages',
    '',
    `- [About](${siteUrl}/about/): background, experience, training and recognition`,
    `- [Work](${siteUrl}/work/): all ${projects.length} projects`,
    `- [Writing](${siteUrl}/writing/): a brand film and a script extract`,
    `- [Contact](${siteUrl}/contact/): how to get in touch about branded content production, creative direction and writing`,
    '',
    '## Recognition',
    '',
    ...person.award.map((a) => `- ${a}`),
    '',
  ];

  for (const category of order) {
    const group = projects.filter((p) => p.category === category);
    if (group.length === 0) continue;
    lines.push(`## ${categories[category]}`, '');
    for (const p of group) {
      const client = p.client ? ` for ${p.client}` : '';
      const summary = p.metaDescription || p.description[0];
      lines.push(`- [${p.title}](${siteUrl}/work/${p.slug}/): ${p.role}${client}, ${p.year}. ${summary}`);
    }
    lines.push('');
  }

  lines.push('## Profiles', '', ...sameAs.map((url) => `- ${url}`), '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
