import { sent } from '$lib/map/index.server';
export const prerender = true;
export const load = () => ({ chart: sent() });
