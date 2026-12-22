// /llms.txt: short index for AI assistants and answer engines (llmstxt.org).
import type { APIRoute } from 'astro';
import { llmsIndex } from '../lib/machine';

export const GET: APIRoute = async () =>
  new Response(await llmsIndex(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
