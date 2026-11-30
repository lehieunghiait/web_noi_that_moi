// Dựng nhanh giá trị richText (Lexical) từ các đoạn văn thuần.
const textNode = (text: string) => ({ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 });

const paragraphNode = (text: string) => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr' as const,
  textFormat: 0,
  textStyle: '',
  children: [textNode(text)],
});

const root = (children: unknown[]) => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr' as const, children },
});

export const paragraphs = (texts: string[]) => root(texts.map(paragraphNode));

// Như paragraphs nhưng hỗ trợ "## Tiêu đề", "### Tiêu đề phụ" và các dòng "- " liên tiếp thành danh sách.
export const richDoc = (lines: string[]) => {
  const children: unknown[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    children.push({
      type: 'list',
      listType: 'bullet',
      tag: 'ul',
      start: 1,
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: list.map((t, i) => ({
        type: 'listitem',
        value: i + 1,
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [textNode(t)],
      })),
    });
    list = [];
  };
  for (const line of lines) {
    if (line.startsWith('- ')) {
      list.push(line.slice(2));
      continue;
    }
    flush();
    const h = /^(#{2,3}) (.*)$/.exec(line);
    if (h) {
      children.push({
        type: 'heading',
        tag: h[1].length === 2 ? 'h2' : 'h3',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [textNode(h[2])],
      });
    } else {
      children.push(paragraphNode(line));
    }
  }
  flush();
  return root(children);
};
