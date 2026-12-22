// /llms-full.txt: the whole portfolio as Markdown, case studies included.
import type { APIRoute } from 'astro';
import { portfolioMarkdown } from '../lib/machine';

export const GET: APIRoute = async () =>
  new Response(await portfolioMarkdown(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
