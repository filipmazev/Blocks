# Field action

Import `FieldActionDirective` from `@filip.mazev/blocks/forms` and add `bxFieldAction` to a native `button type="button"` inside a field adornment. Supply an
accessible action name and bind disabled state. The directive supplies presentation only; the application owns activation and focus behavior.

```html
<bx-input-field label="Reference" [(value)]="reference">
    <span bxSuffix
        ><button bxFieldAction type="button" aria-label="Look up reference" (click)="lookup()"><bx-icon name="search" /></button
    ></span>
</bx-input-field>
```

Import InputField, SuffixDirective and Icon for this example. Prefer built-in password and copy actions when those fit the task.

Built-in clear, password reveal, copy and picker buttons share this styling: centered glyphs, square hover/pressed backings, visible keyboard focus and disabled
feedback. The default action box uses geometry `control-sm` (32px) and the glyph uses `icon-sm` (1rem). `--bx-field-action-size` and
`--bx-field-action-icon-size` override them together across mounted fields. `--bx-field-action-gap` controls grouped actions (default spacing 1).

`--bx-field-content-inset` supplies the default content alignment reference (spacing 3). The shared edge inset subtracts half the difference between action and
glyph sizes, so a 32px button with a 16px glyph has a 4px outside margin and a 12px glyph inset. Keep the content inset greater than that half-difference to
retain a visible outside margin when enlarging action boxes. InputField inherits its reference from `--bx-input-padding-inline`.

For custom field layouts, import `core/styles/helpers` and use `field-action-group` on the action row and `field-action` on action buttons. The existing
`field-clear-action` Sass mixin is a compatibility alias. Do not add component-specific padding to the button or shift its glyph; place spacing on the group.
