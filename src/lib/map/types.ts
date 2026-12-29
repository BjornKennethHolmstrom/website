export type Lang = 'en' | 'sv';
export type Both = Record<Lang, string>;
export type Kind = 'paper' | 'report' | 'book' | 'essay' | 'post' | 'creation' | 'philosophy' | 'guide' | 'simulation' | 'app';
/** A piece as it is found on the site. */
export type Source = { url: string; kind: Kind; year: number | null; tags: string[]; title: Both; about: Both; hasSwedish: boolean; text: Both; raw: string };
/** Another piece close by, and why. */
export type Near = { to: number; why: Both };
export type Piece = Omit<Source, 'text' | 'raw' | 'tags'> & { place: string; light: boolean; x: number; y: number; near: Near[]; topics: number[] };
/** The map as it is sent to the page: each reason is kept once, and `near` holds [piece, reason]. */
export type SentPiece = Omit<Piece, 'near'> & { near: [number, number][] };
export type Sent = Omit<Chart, 'pieces'> & { pieces: SentPiece[]; reasons: Both[]; starts: { piece: number; ask: Both }[]; byHand: number };
export type Place = { id: string; name: Both; about: Both; x: number; y: number; r: number; shore: string; label: [number, number] };
/** `tall` is another way to lay out the same islands, for narrow screens. */
export type Tall = { width: number; height: number; at: [number, number][] };
export type Chart = { tall: Tall; width: number; height: number; places: Place[]; pieces: Piece[]; topics: Both[] };
