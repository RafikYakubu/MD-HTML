function convertMarkdown() {
  const input = document.getElementById('markdown-input').value;

  // Process line by line, then join — handles multi-line correctly
  const html = input
    .split('\n')
    .map(line => {
      // ── Block-level elements (must start at beginning of line) ──

      // Headings: only if line starts with # (optional leading spaces, no other chars)
      if (/^\s*### /.test(line)) {
        line = line.replace(/^\s*### (.+)$/, (_, content) => `<h3>${applyInline(content)}</h3>`);
        return line;
      }
      if (/^\s*## /.test(line)) {
        line = line.replace(/^\s*## (.+)$/, (_, content) => `<h2>${applyInline(content)}</h2>`);
        return line;
      }
      if (/^\s*# /.test(line)) {
        line = line.replace(/^\s*# (.+)$/, (_, content) => `<h1>${applyInline(content)}</h1>`);
        return line;
      }

      // Blockquote: > at start of line (optional leading spaces, no other chars before >)
      if (/^\s*> /.test(line)) {
        line = line.replace(/^\s*> (.+)$/, (_, content) => `<blockquote>${applyInline(content)}</blockquote>`);
        return line;
      }

      // ── Inline-only line (no block match) ──
      return applyInline(line);
    })
    .join('');

  return html;
}

// Apply inline transformations to a piece of text
function applyInline(text) {
  // Images before links (images have a leading !)
  text = text.replace(/!\[([^\]]*)\]\(([^)]*)\)/g, '<img alt="$1" src="$2">');

  // Links
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // Bold: ** or __ (handle double before single)
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__(.+?)__/g, '<strong>$1</strong>');

  // Italic: * or _ (single, not preceded/followed by another * or _)
  text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
  text = text.replace(/_(.+?)_/g, '<em>$1</em>');

  return text;
}

// Wire up the input event
document.getElementById('markdown-input').addEventListener('input', () => {
  const result = convertMarkdown();

  // Show raw HTML as text
  document.getElementById('html-output').textContent = result;

  // Render HTML in preview
  document.getElementById('preview').innerHTML = result;
});