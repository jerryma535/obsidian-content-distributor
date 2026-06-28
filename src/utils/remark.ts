/**
 * Convert Obsidian Markdown to a cleaned-up HTML string
 * that can be styled into platform-specific previews.
 */
export function markdownToHtml(md: string): string {
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Headings
  html = html.replace(/^###### (.*$)/gm, "<h6>$1</h6>");
  html = html.replace(/^##### (.*$)/gm, "<h5>$1</h5>");
  html = html.replace(/^#### (.*$)/gm, "<h4>$1</h4>");
  html = html.replace(/^### (.*$)/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*$)/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*$)/gm, "<h1>$1</h1>");

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Inline code
  html = html.replace(/`(.+?)`/g, "<code>$1</code>");

  // Links and images
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');

  // Unordered lists
  html = html.replace(/^- (.*$)/gm, "%%UL_LI%%$1</li>");

  // Ordered lists — remove the number, we'll auto-increment later
  html = html.replace(/^\d+\. (.*$)/gm, "%%OL_LI%%$1</li>");

  // Blockquotes
  const lines = html.split("\n");
  const blockResult: string[] = [];
  let inBq = false;
  let bqBuf: string[] = [];
  for (const line of lines) {
    const m = line.match(/^&gt;[\s]?(.*)$/);
    if (m) {
      if (!inBq) { inBq = true; bqBuf = []; }
      bqBuf.push(m[1] || "");
    } else {
      if (inBq) {
        const c = bqBuf.map(l => l.trim()).filter(l => l).join("<br />");
        if (c) blockResult.push(`<blockquote><p>${c}</p></blockquote>`);
        inBq = false; bqBuf = [];
      }
      blockResult.push(line);
    }
  }
  if (inBq) {
    const c = bqBuf.map(l => l.trim()).filter(l => l).join("<br />");
    if (c) blockResult.push(`<blockquote><p>${c}</p></blockquote>`);
  }
  html = blockResult.join("\n");

  // Wrap unordered lists
  html = html.replace(/(%%UL_LI%%.*?<\/li>\n?)+/g, (match) => {
    return `<ul>${match.replace(/%%UL_LI%%/g, "<li>")}</ul>`;
  });

  // Wrap ordered lists with auto-incrementing numbers
  // \s* allows blank lines between items so they stay in one group
  html = html.replace(/(%%OL_LI%%.*?<\/li>\s*)+/g, (match) => {
    const trimmed = match.replace(/\s+$/, "");
    let counter = 1;
    const items = trimmed.replace(/%%OL_LI%%(.*?)<\/li>/g, (_mm: string, content: string) => {
      const num = counter++;
      return `<p style="margin:0 0 8px;"><span style="margin-right:6px;">${num}.</span>${content}</p>`;
    });
    return `<div>${items}</div>`;
  });

  // Horizontal rules
  html = html.replace(/^---$/gm, "<hr />");

  // Paragraphs
  const finalLines = html.split("\n");
  const finalResult: string[] = [];
  const blockTags = ["<h", "<ul", "<ol", "<li", "<blockquote", "<hr", "<img", "<div", "</ul", "</ol", "</blockquote", "</div"];
  for (const line of finalLines) {
    const t = line.trim();
    if (!t) { finalResult.push(""); continue; }
    if (blockTags.some(tag => t.startsWith(tag))) {
      finalResult.push(t);
    } else {
      finalResult.push(`<p>${t}</p>`);
    }
  }

  return finalResult.join("\n");
}
