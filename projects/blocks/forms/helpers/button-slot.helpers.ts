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
    if (!icon.contains(node) && node.textContent?.trim() && isRenderedButtonText(node, label)) {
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
 * Check whether projected text is painted for optical classification, including responsive and reserved state labels.
 * @param node - Text node in the projected label.
 * @param label - Boundary for the ancestor check.
 * @returns Whether the projected text is visible inside the label boundary.
 */
export function isRenderedButtonText(node: Node, label: Element): boolean {
  let ancestor = node.parentElement;

  while (ancestor && ancestor !== label) {
    const style = getComputedStyle(ancestor);

    if (style.display === 'none' || style.visibility === 'hidden') return false;

    ancestor = ancestor.parentElement;
  }

  return true;
}
