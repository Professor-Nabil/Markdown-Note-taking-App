import MarkdownIt from 'markdown-it';

const md = new MarkdownIt();

export const renderMarkdown = (content: string): string => {
  return md.render(content);
};
