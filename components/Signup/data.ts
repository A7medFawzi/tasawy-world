/** The nine secret-code pictures (shapes copied from board Signup-4-PIN). The id is what the database checks. */
export const PIN_PICTURES = [
  { id: 'star', svg: "<path d=\"M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z\" fill=\"#FFBE21\" stroke=\"#E09A00\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path>" },
  { id: 'moon', svg: "<path d=\"M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10z\" fill=\"#5B8DEF\" stroke=\"#3F6FD0\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path>" },
  { id: 'sun', svg: "<circle cx=\"32\" cy=\"32\" r=\"12\" fill=\"#FE9A2E\"></circle><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(0 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(45 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(90 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(135 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(180 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(225 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(270 32 32)\"></rect><rect x=\"30\" y=\"6\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#FE9A2E\" transform=\"rotate(315 32 32)\"></rect>" },
  { id: 'apple', svg: "<path d=\"M32 22c-6-5-20-4-20 12 0 12 9 22 14 22 3 0 4-2 6-2s3 2 6 2c5 0 14-10 14-22 0-16-14-17-20-12z\" fill=\"#F0605D\"></path><path d=\"M32 22c0-6 2-10 6-12\" stroke=\"#7A4B2A\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"></path><path d=\"M36 14c4-4 10-4 12-2-3 4-8 5-12 2z\" fill=\"#4CB36B\"></path>" },
  { id: 'fish', svg: "<g transform=\"translate(32 32) scale(1.3) translate(-32 -32)\"><path d=\"M8 32c8-12 26-14 38 0-12 14-30 12-38 0z\" fill=\"#2BB3A3\"></path><path d=\"M44 32l12-10v20z\" fill=\"#1E9486\"></path><circle cx=\"20\" cy=\"30\" r=\"3\" fill=\"#fff\"></circle><circle cx=\"20\" cy=\"30\" r=\"1.5\" fill=\"#262039\"></circle></g>" },
  { id: 'rose', svg: "<circle cx=\"44\" cy=\"28\" r=\"9\" fill=\"#F27BA8\"></circle><circle cx=\"36\" cy=\"39\" r=\"9\" fill=\"#F27BA8\"></circle><circle cx=\"22\" cy=\"35\" r=\"9\" fill=\"#F27BA8\"></circle><circle cx=\"22\" cy=\"21\" r=\"9\" fill=\"#F27BA8\"></circle><circle cx=\"36\" cy=\"17\" r=\"9\" fill=\"#F27BA8\"></circle><circle cx=\"32\" cy=\"28\" r=\"7\" fill=\"#FFBE21\"></circle><path d=\"M32 40v18\" stroke=\"#4CB36B\" stroke-width=\"4\" stroke-linecap=\"round\"></path>" },
  { id: 'car', svg: "<path d=\"M10 38l5-12c1-3 3-4 6-4h20c3 0 5 1 6 4l5 12v8H10z\" fill=\"#3A8DDE\"></path><path d=\"M19 26h26l3 9H16z\" fill=\"#CFE6FA\"></path><circle cx=\"20\" cy=\"46\" r=\"6\" fill=\"#262039\"></circle><circle cx=\"44\" cy=\"46\" r=\"6\" fill=\"#262039\"></circle>" },
  { id: 'tree', svg: "<rect x=\"28\" y=\"38\" width=\"8\" height=\"18\" rx=\"2\" fill=\"#A0673A\"></rect><circle cx=\"32\" cy=\"26\" r=\"16\" fill=\"#4CB36B\"></circle><circle cx=\"24\" cy=\"30\" r=\"9\" fill=\"#5CC27B\"></circle>" },
  { id: 'heart', svg: "<path d=\"M32 54S10 40 10 24c0-7 5-12 11-12 5 0 8 3 11 7 3-4 6-7 11-7 6 0 11 5 11 12 0 16-22 30-22 30z\" fill=\"#E86A92\"></path>" },
] as const;
export type PinPictureId = (typeof PIN_PICTURES)[number]['id'];

/** Avatars (CLAUDE.md §3.5: the parent picks the avatar id). «للصغار» = the plain set, «للأكبر سنًّا» = the «cool» set. */
export const AVATARS = {
  young: [
    { id: 'av_fennec', bg: '#FCEBD0' },
    { id: 'av_camel', bg: '#F6E2CC' },
    { id: 'av_hoopoe', bg: '#FFE3D3' },
    { id: 'av_owl', bg: '#DDF1EE' },
    { id: 'av_cat', bg: '#ECEBF2' },
    { id: 'av_turtle', bg: '#E3F3DA' },
  ],
  older: [
    { id: 'av_fennec_cool', bg: '#FCEBD0' },
    { id: 'av_camel_cool', bg: '#F6E2CC' },
    { id: 'av_hoopoe_cool', bg: '#FFE3D3' },
    { id: 'av_owl_cool', bg: '#DDF1EE' },
    { id: 'av_cat_cool', bg: '#ECEBF2' },
    { id: 'av_turtle_cool', bg: '#E3F3DA' },
  ],
} as const;
export const ALL_AVATARS = [...AVATARS.young, ...AVATARS.older];

/** Ages 6–12 (years only, never a birth date) and primary grades 1–6; the labels come from the screen texts. */
export const AGES = [6, 7, 8, 9, 10, 11, 12] as const;
export const GRADES = [1, 2, 3, 4, 5, 6] as const;

/** Version of the privacy policy the parent agrees to (board Signup-2: «الإصدار ١٫٠»). Recorded with every consent. */
export const POLICY_VERSION = '1.0';

/** Shown where a screen text is not written yet (error and confirmation boards are still to come). */
export const TODO_CONTENT = 'TODO(content)';
