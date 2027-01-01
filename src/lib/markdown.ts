/** Removes a markdown file's first heading (ATX "# Title" or a setext title), when it opens the file. */
export function withoutLeadingHeading(markdown: string): string {
  return markdown.replace(/^\s*(#{1,6} [^\n]*|[^\n]+\n[=-]{3,})\n+/, '');
}
