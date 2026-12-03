/**
 * Determine which logical edge a single visual occupies beside the rendered label.
 *
 * Text inside the visual, such as an SVG title or a badge, is part of that visual. A visual between two pieces of label text has no edge correction.
 * @param label - Element containing the button's projected content.
 * @param icon - Projected visual to classify.
 * @returns The visual's logical side, or `null` when the visual has no label beside it or sits inside the label text.
 */
export function getButtonIconSide(label: Element, icon: Element): 'start' | 'end' | null {
  const walker = label.ownerDocument.createTreeWalker(label, NodeFilter.SHOW_TEXT);

  let hasTextBefore = false;
  let hasTextAfter = false;
  let node: Node | null = walker.nextNode();

  while (node) {
    if (!icon.contains(node) && node.textContent?.trim() && isRenderedText(node, label)) {
      if (icon.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING) hasTextBefore = true;
      else hasTextAfter = true;

      if (hasTextBefore && hasTextAfter) return null;
    }

    node = walker.nextNode();
  }

  if (hasTextBefore) return 'end';

  return hasTextAfter ? 'start' : null;
}

/**
 * Check whether projected text participates in layout, including responsive labels suppressed with CSS.
 * @param node - Text node in the projected label.
 * @param label - Boundary for the ancestor check.
 * @returns Whether the projected text participates in layout inside the label.
 */
function isRenderedText(node: Node, label: Element): boolean {
  let ancestor = node.parentElement;

  while (ancestor && ancestor !== label) {
    if (getComputedStyle(ancestor).display === 'none') return false;

    ancestor = ancestor.parentElement;
  }

  return true;
}
