// In Inspiration, indented Markdown bullets are notes on the entry above them.
export function inspirationNotes() {
  return (tree, file) => {
    if (!file.path?.replaceAll("\\", "/").endsWith("/content/inspiration.md")) return;

    for (const list of tree.children.filter(node => node.tagName === "ul")) {
      for (const item of list.children.filter(node => node.tagName === "li")) {
        const notes = item.children.find(node => node.tagName === "ul");
        if (!notes) continue;

        // Markdown wraps titles in paragraphs when list items have blank lines.
        const row = item.children.flatMap(node => node.tagName === "p" ? node.children : node);
        const title = row.find(node => node.tagName === "a")?.children[0]?.value;
        const disclosure = {
          type: "element", tagName: "details", properties: { className: ["inspiration-notes"] },
          children: [
            {
              type: "element", tagName: "summary", children: [],
              properties: { ariaLabel: title ? `Notes on ${title}` : "Notes" },
            },
            notes,
          ],
        };

        // Astro parses inline HTML after this step. Keep the book date outside
        // the expanding content so it stays alongside the title.
        const date = row.findIndex(node => node.type === "raw" && /^<time\b/i.test(node.value));
        const label = row.slice(0, date < 0 ? row.indexOf(notes) : date);
        item.children = [
          { type: "element", tagName: "div", properties: {}, children: [...label, disclosure] },
          ...(date < 0 ? [] : row.slice(date, row.indexOf(notes))),
        ];
      }
    }
  };
}
