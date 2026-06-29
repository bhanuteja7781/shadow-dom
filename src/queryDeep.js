export function queryDeep(selector, root = document) {
  const results = [];

  function walk(node) {
    if (!node) return;

    if (node.querySelectorAll) {
      results.push(...node.querySelectorAll(selector));
    }

    for (const el of node.children || []) {
      if (el.shadowRoot) walk(el.shadowRoot);
      walk(el);
    }
  }

  walk(root);
  return results;
}
