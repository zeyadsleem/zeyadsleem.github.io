// Isolate numeric tokens (192, 18+, 75/75, 50–100+) in <bdi> so bidi
// reordering never moves signs or slashes inside Arabic text.
export function nums(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/(\+?\d[\d.,]*(?:\s?[–—/-]\s?\+?\d[\d.,]*)?\+?%?)/g, '<bdi class="num">$1</bdi>');
}
