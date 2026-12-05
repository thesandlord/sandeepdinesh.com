// Public margin notes. A blockquote immediately after a block, opening with
// a [!Label] marker, renders beside that block (under it on a narrow screen).
//
// The paragraph readers are commenting on.
//
// > [!2026]
// > What you think about it now. Everyone who can read the post can read this.

const MARKER = /^\[!([^\]]+)\][ \t]*\n?/;

const ATTACHABLE = new Set([
  'paragraph',
  'heading',
  'list',
  'code',
  'blockquote',
  'table',
  'thematicBreak',
  'html',
]);

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function parseComment(node) {
  if (node?.type !== 'blockquote' || node.children?.length === 0) return null;

  const first = node.children[0];
  if (first?.type !== 'paragraph' || first.children?.length === 0) return null;

  const head = first.children[0];
  if (head?.type !== 'text') return null;

  const match = head.value.match(MARKER);
  if (!match) return null;

  head.value = head.value.slice(match[0].length).replace(/^\n/, '');
  if (head.value === '') first.children.shift();
  while (first.children[0]?.type === 'break') first.children.shift();
  if (first.children.length === 0) node.children.shift();
  if (node.children.length === 0) return null;

  return { label: match[1].trim(), body: node.children };
}

function noteHtml(comment, id) {
  const label = escapeHtml(comment.label);
  return [
    {
      type: 'html',
      value: `<div class="margin-note" id="${id}"><p class="margin-note-label">${label}</p><div class="margin-note-body">`,
    },
    ...comment.body,
    { type: 'html', value: '</div></div>' },
  ];
}

function wrap(block, comments, state) {
  const notes = comments.flatMap((comment) => {
    state.count += 1;
    return noteHtml(comment, `comment-${state.count}`);
  });

  if (!block) {
    return [
      {
        type: 'html',
        value: '<div class="annotated annotated-unanchored"><aside class="margin-comment" aria-label="Comments">',
      },
      ...notes,
      { type: 'html', value: '</aside></div>' },
    ];
  }

  return [
    { type: 'html', value: '<div class="annotated"><div class="annotated-text">' },
    block,
    { type: 'html', value: '</div><aside class="margin-comment" aria-label="Comments">' },
    ...notes,
    { type: 'html', value: '</aside></div>' },
  ];
}

function transform(parent, state) {
  if (!parent || !Array.isArray(parent.children)) return;

  for (const child of parent.children) transform(child, state);

  const out = [];
  let last = null;

  for (let i = 0; i < parent.children.length; i += 1) {
    const node = parent.children[i];
    const comment = parseComment(node);

    if (comment) {
      const batch = [comment];
      while (i + 1 < parent.children.length) {
        const next = parseComment(parent.children[i + 1]);
        if (!next) break;
        batch.push(next);
        i += 1;
      }

      const wrapped = wrap(last ? last.node : null, batch, state);
      if (last) {
        out.splice(last.index, 1, ...wrapped);
        last = null;
      } else {
        out.push(...wrapped);
      }
      continue;
    }

    out.push(node);
    if (ATTACHABLE.has(node.type)) {
      last = { node, index: out.length - 1 };
    } else {
      last = null;
    }
  }

  parent.children = out;
}

export function remarkMarginComments() {
  return (tree) => {
    transform(tree, { count: 0 });
  };
}
