// Personajele: bule de dialog cu față. look = [formă, culoare, ochi, gură]
const INK = "#211a2b";
const COLORS = ["#ffffff", "#ff93c9", "#a283ff", "#63cbff", "#ff9233", "#86e3bf", "#cf9566", "#4b74ff", "#d6f063", "#ff6a55"];
const spikes = Array.from({ length: 22 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 11, r = i % 2 ? 33 : 43;
  return (50 + Math.cos(a) * r * 1.06).toFixed(1) + " " + (46 + Math.sin(a) * r).toFixed(1);
}).join("L");
const BODIES = [
  "M50 9c23 0 39 16 39 37S73 83 50 83c-5 0-9-.6-13-2L16 94l5-22C14 65 11 56 11 46 11 25 27 9 50 9z",
  "M27 11h46c10 0 16 6 16 16v39c0 10-6 16-16 16H50L31 96V82h-4c-10 0-16-6-16-16V27c0-10 6-16 16-16z",
  "M31 80C15 80 6 68 11 55 3 43 11 28 25 28 29 12 48 5 60 16c14-6 28 4 27 19 10 9 6 26-7 28-2 12-14 19-27 17L70 96z",
  "M" + spikes + "Z",
  "M50 6c22 0 32 18 32 41S71 84 51 84c-3 0-6-.3-9-1L22 96l5-20c-6-7-9-17-9-29C18 24 28 6 50 6z",
  "M34 12h32c5 0 8 2 11 6l13 21c3 5 3 9 0 14L78 74c-3 5-6 7-11 7H52L34 96V81c-5 0-8-2-11-7L10 53c-3-5-3-9 0-14l13-21c3-4 6-6 11-6z"
];
const dot = (x, y, r, f = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ball = (x, y, r, dx = 1, dy = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/>` + dot(x + dx, y + dy, r * .48);
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const EYES = [
  () => ball(37, 38, 9) + ball(63, 38, 9),
  () => ball(36, 39, 7, 0, 0) + ball(63, 36, 12, -2, 2),
  () => ball(37, 39, 9, 0, 3) + ball(63, 39, 9, 0, 3) + `<path d="M26 38a11 11 0 0 1 22 0zM52 38a11 11 0 0 1 22 0z" fill="${INK}"/>`,
  () => ball(50, 36, 15, 0, 2),
  () => dot(37, 39, 5.5) + dot(63, 39, 5.5),
  () => ball(37, 40, 9, 2, 0) + ball(63, 40, 9, 2, 0) + line("M27 25l15 5M73 25l-15 5", 5),
  () => dot(38, 39, 4.5) + dot(62, 39, 4.5) + `<g fill="none" stroke="${INK}" stroke-width="3.5"><circle cx="37" cy="39" r="11"/><circle cx="63" cy="39" r="11"/><path d="M48 38q2-2 4 0"/></g>`,
  () => line("M28 40q8-10 17 0M55 40q8-10 17 0", 5)
];
const MOUTHS = [
  `<path d="M35 56h30c0 11-6 17-15 17s-15-6-15-17z" fill="${INK}"/><path d="M42 69c2-5 14-5 16 0-4 5-12 5-16 0z" fill="#ff6a55"/>`,
  `<ellipse cx="50" cy="63" rx="7" ry="8" fill="${INK}"/>`,
  line("M37 63q6-6 13 0t13 0"),
  `<path d="M34 56h32v5c0 7-5 11-16 11S34 68 34 61z" fill="${INK}"/><path d="M37 56h26v5H37z" fill="#fff"/>`,
  line("M38 61q14 9 25-4"),
  line("M36 59q14 12 28 0") + `<path d="M52 64h11v5a5.5 5.5 0 0 1-11 0z" fill="#ff6a55" stroke="${INK}" stroke-width="3"/>`,
  line("M39 66q11-10 22 0")
];
const at = (list, i) => list[Math.abs(i | 0) % list.length];
export const color = look => at(COLORS, look?.[1]);
export const randomLook = () => [BODIES, COLORS, EYES, MOUTHS].map(l => Math.floor(Math.random() * l.length));
export const face = look => {
  const [b, , e, m] = Array.isArray(look) ? look : [];
  return `<svg class="face" viewBox="0 0 100 100" aria-hidden="true"><path d="${at(BODIES, b)}" fill="${color(look)}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
    + at(EYES, e)() + `<g class="shut">${at(MOUTHS, m)}</g><g class="talk"><ellipse cx="50" cy="64" rx="13" ry="10" fill="${INK}"/><path d="M41 69c3-4 15-4 18 0-4 6-14 6-18 0z" fill="#ff6a55"/></g></svg>`;
};
