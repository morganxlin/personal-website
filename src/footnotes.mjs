// Poems keep their original whitespace. Essays use Markdown. Both keep the
// numbers the author chose and give each repeated reference its own return link.
export function createNotes() {
  const numbered = new Map();

  function keepLine(line) {
    const definition = line.match(/^\[\^(\d+)\]:\s*([\s\S]+)$/);
    if (!definition || !definition[2].trim() || numbered.has(definition[1])) return true;
    numbered.set(definition[1], { text: definition[2].trim(), references: [] });
    return false;
  }

  function splitReferences(text) {
    return text.split(/(\[\^\d+\])/).map(part => {
      const number = part.match(/^\[\^(\d+)\]$/)?.[1];
      const note = number && numbered.get(number);
      if (!note) return part;
      const id = `ref-${number}-${note.references.length + 1}`;
      note.references.push(id);
      return { number, id };
    });
  }

  return { numbered, keepLine, splitReferences };
}

export function essayNotes() {
  return (tree, file) => {
    if (!file.path?.replaceAll("\\", "/").includes("/content/essays/")) return;
    const { numbered, keepLine, splitReferences } = createNotes();
    const frontmatter = file.data.astro.frontmatter;
    tree.children = tree.children.filter(node => {
      if (node.type !== "footnoteDefinition") return true;
      const { start, end } = node.position;
      return keepLine(file.value.slice(start.offset, end.offset).trim());
    });
    const general = (frontmatter.margin ?? "").split("\n").map(line => line.trim())
      .filter(Boolean).filter(keepLine);

    // References defined in the margin arrive as plain text. Leave code,
    // existing links and other Markdown formatting intact.
    function transform(node) {
      if (node.type === "link" || node.type === "linkReference") return node;
      if (node.children) node.children = node.children.flatMap(transform);
      const marker = node.type === "footnoteReference";
      if (marker && !numbered.has(node.identifier)) return node;
      if (!marker && (node.type !== "text" || !node.value.includes("[^"))) return node;
      const text = marker ? `[^${node.identifier}]` : node.value;
      return splitReferences(text).filter(Boolean).map(part => {
        if (typeof part === "string") return { type: "text", value: part };
        const { number, id } = part;
        return {
          type: "html",
          value: `<sup><a class="poem-ref" id="${id}" href="#note-${number}" aria-label="Footnote ${number}">${number}</a></sup>`,
        };
      });
    }

    if (numbered.size) transform(tree);
    frontmatter.essayNotes = { numbered: [...numbered], general };
  };
}
