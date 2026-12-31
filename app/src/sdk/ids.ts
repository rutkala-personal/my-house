/** `base` with a random ending, not in `taken`: an identity that nothing had before, also nothing that was removed since
 *  (other items may still point at the removed one). */
export function freshId(base: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  for (;;) {
    const id = `${base}-${[...crypto.getRandomValues(new Uint8Array(6))].map(b => (b % 36).toString(36)).join('')}`;
    if (!used.has(id)) return id;
  }
}
