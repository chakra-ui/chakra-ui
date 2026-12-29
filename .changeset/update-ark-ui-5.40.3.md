---
"@chakra-ui/react": patch
---

Update Ark UI to v5.40.3.

- **Rating Group**: Add an `invalid` prop that sets `aria-invalid` on the
  control. It also picks it up from `Field.Root`.
- **Menu**: Add `initialFocusEl` and `finalFocusEl` to choose which element gets
  focus when the menu opens and closes.
- **Color Picker**: Add support for the space-separated color syntax, e.g.
  `rgb(255 0 0 / 50%)`.
- **Combobox**: Add a `highlightedItem` translation for the option announced on
  highlight.
- **Date Input**: Fix segment labels always being announced in English. They now
  follow `locale`.
- **Popover, Menu**: Fix opening one popup while another is open closing both.
- **Combobox, Select, Listbox, Menu**: Fix the page scrolling when the
  highlighted item scrolls into view, and the list jumping to the top while its
  exit animation plays.
- **Combobox**: Fix the input taking focus when the combobox mounts open without
  `autoFocus`.
- **Select**: Fix clicking the label opening the hidden native picker in Chrome.
- **Menu**: Fix Enter, Space and the arrow keys opening a disabled menu trigger.
- **Checkbox, Switch**: Fix the hidden input staying toggled when a controlled
  checkbox or switch keeps its value.
- **Dialog, Drawer, Popover**: Fix the iOS keyboard not opening for the
  initially focused field when the content mounts.
- **Carousel**: Fix autoplay restarting the page's delay when it resumes on the
  same page.
- **Collapsible**: Fix the trigger staying focusable when the collapsible is
  disabled.
- **Number Input**: Fix fast typing dropping keys.
- **Slider**: Fix stepping past `max` with a decimal `step` moving the value
  down, and the value staying outside the range when `min` or `max` changes.
- **Date Picker**: Fix the week number showing `53` instead of `1` for weeks
  starting in late December.
- **File Upload**: Keep the files that fit when a drop or selection exceeds
  `maxFiles`, and fix `FileUpload.ItemPreviewImage` intermittently failing to
  load.
- **Toast**: Fix the expanded stack collapsing while toasts slide into a
  dismissed toast's place.
- **Tree View**: Fix node checkboxes having no accessible name.
