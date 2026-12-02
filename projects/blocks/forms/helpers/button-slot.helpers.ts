/**
 * Whether a projected slot element declares a marker attribute.
 *
 * HTML elements lowercase attribute names while SVG elements keep their authored casing, so a marker written as `bxIconStart` can
 * appear as `bxiconstart` in the DOM. Both spellings are accepted.
 * @param element - Projected leading or trailing slot element.
 * @param attribute - Marker attribute as written in the template, such as `bxIconStart`.
 * @returns Whether the element declares the marker in either casing.
 */
export function hasSlotAttribute(element: Element, attribute: string): boolean {
  return element.hasAttribute(attribute) || element.hasAttribute(attribute.toLowerCase());
}

/**
 * Whether any non-whitespace text precedes an element inside its label.
 *
 * Buttons accept marked slots (`bxIconStart`, `bxIconEnd`) and unmarked visuals such as a plain `bx-icon`. DOM order decides the side of an
 * unmarked visual, so a decorative visual placed after the label keeps the trailing padding.
 * @param label - Element containing the button label text and projected visuals.
 * @param element - Projected visual to classify.
 * @returns Whether text content appears before the visual.
 */
export function hasPrecedingLabelText(label: Element, element: Element): boolean {
  const walker = label.ownerDocument.createTreeWalker(label, NodeFilter.SHOW_TEXT);

  let node: Node | null = walker.nextNode();

  while (node) {
    const precedes = element.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING;

    if (precedes && node.textContent?.trim()) return true;

    node = walker.nextNode();
  }

  return false;
}
