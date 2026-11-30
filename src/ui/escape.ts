const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * Escapes HTML special characters so dynamic strings can be interpolated safely
 * into DOM templates without XSS risk.
 */
export function esc(value: unknown): string {
  const str = value == null ? "" : String(value);
  return str.replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

/**
 * Escapes HTML and converts inline `backtick` spans to styled <code> tags.
 */
export function formatInlineCode(value: unknown): string {
  return esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
}
