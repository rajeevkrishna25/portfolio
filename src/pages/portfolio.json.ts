// /portfolio.json: structured profile, experience and projects for agents and tools.
import type { APIRoute } from 'astro';
import { portfolioJson } from '../lib/machine';

export const GET: APIRoute = async () =>
  new Response(await portfolioJson(), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
