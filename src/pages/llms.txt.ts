import type { APIRoute } from 'astro';
import { byGroup, groupLabels } from '../data/pages';
import { site, utilityLinks } from '../data/site';
import { locales } from '../i18n/config';
import type { PageGroup } from '../data/types';

const abs = (path: string) => new URL(path, site.url).href;

/**
 * /llms.txt (https://llmstxt.org): a plain summary of the site for AI tools,
 * built from the same page data as the sitemap so it can't drift.
 * English pages only; every page also exists in some or all of the listed languages.
 */
export const GET: APIRoute = () => {
  const groups: PageGroup[] = ['test', 'speaker', 'platform', 'device', 'fix'];
  const sections = groups
    .map((group) => {
      const lines = byGroup(group).map((p) => `- [${p.nav}](${abs(`/${p.slug}`)}): ${p.blurb}`);
      return lines.length ? `## ${groupLabels[group]}\n\n${lines.join('\n')}` : '';
    })
    .filter(Boolean);

  const body = [
    `# ${site.name}`,
    '',
    `> Free online microphone, webcam and speaker tests that run entirely in the browser, plus step-by-step guides for fixing microphone problems. Nothing is installed, and audio and video are processed on the visitor's device, not uploaded.`,
    '',
    `The site is available in ${locales.length} languages (${locales.join(', ')}). The homepage is the main microphone test: ${abs('/')}`,
    '',
    ...sections.flatMap((s) => [s, '']),
    '## About',
    '',
    ...utilityLinks.map((l) => `- [${l.label}](${abs(l.href)})`),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
