# @chakra-ui/react

## 3.39.0

### Minor Changes

- [#11125](https://github.com/chakra-ui/chakra-ui/pull/11125)
  [`1765e51`](https://github.com/chakra-ui/chakra-ui/commit/1765e51438b99f9f158f61d1603b000c3c45382c)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - **[New]
  Navigation Menu**: Add a site navigation bar with dropdown panels, an optional
  shared viewport that resizes between items, an active indicator, and a trigger
  indicator that rotates when its panel opens. Comes with `subtle`, `solid` and
  `plain` variants and `sm`, `md` and `lg` sizes.

  ```tsx
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          Products <NavigationMenu.TriggerIndicator />
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="pricing">
        <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.ViewportPositioner>
      <NavigationMenu.Viewport />
    </NavigationMenu.ViewportPositioner>
  </NavigationMenu.Root>
  ```

- [#10410](https://github.com/chakra-ui/chakra-ui/pull/10410)
  [`9a2bad0`](https://github.com/chakra-ui/chakra-ui/commit/9a2bad09163c4d11f5a557e483b328544741d4d9)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - **[New] Tour**:
  Add a component that guides users through your interface one highlighted step
  at a time, with tooltip, dialog, floating and wait steps.

  ```tsx
  const tour = useTour({ steps })

  <Tour.Root tour={tour}>
    <Portal>
      <Tour.Backdrop />
      <Tour.Spotlight />
      <Tour.Positioner>
        <Tour.Content>
          <Tour.Title />
          <Tour.Description />
          <Tour.Control>
            <Tour.ProgressText />
            <Tour.Actions>
              {(actions) =>
                actions.map((action) => (
                  <Tour.ActionTrigger key={action.label} action={action}>
                    {action.label}
                  </Tour.ActionTrigger>
                ))
              }
            </Tour.Actions>
          </Tour.Control>
        </Tour.Content>
      </Tour.Positioner>
    </Portal>
  </Tour.Root>
  ```

### Patch Changes

- [#11132](https://github.com/chakra-ui/chakra-ui/pull/11132)
  [`ad10f4a`](https://github.com/chakra-ui/chakra-ui/commit/ad10f4a83ef851bfae52db67787a070c95ba4ed6)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Fix `AspectRatio`
  throwing
  `React.Children.only expected to receive a single React element child` when
  rendered from a server component in development.

- [#11159](https://github.com/chakra-ui/chakra-ui/pull/11159)
  [`acb492e`](https://github.com/chakra-ui/chakra-ui/commit/acb492e5fb7aa191581c806a29b046c96397d895)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Fix
  `useAsyncList` and `useCommandCollection` ignoring `load` being added or
  removed until the filter text changes.

- [#11121](https://github.com/chakra-ui/chakra-ui/pull/11121)
  [`22b76fa`](https://github.com/chakra-ui/chakra-ui/commit/22b76fa46cff0411e37db411727e81ec561bda5c)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix `CodeBlock`
  dropping the first line's indentation when the code starts indented.

- [#11102](https://github.com/chakra-ui/chakra-ui/pull/11102)
  [`12c48bb`](https://github.com/chakra-ui/chakra-ui/commit/12c48bb64833bbcf5cfcb18a923f5c9d90387796)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix
  `highlight.js` code blocks losing token colors and nesting lines when a token
  spans multiple lines.

- [#11140](https://github.com/chakra-ui/chakra-ui/pull/11140)
  [`81e0472`](https://github.com/chakra-ui/chakra-ui/commit/81e0472bcc46fa93116c896f8d0459b22118f5a8)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - CodeBlock: Fix
  the highlight.js adapter throwing on code without a language

- [#11152](https://github.com/chakra-ui/chakra-ui/pull/11152)
  [`bee1ee7`](https://github.com/chakra-ui/chakra-ui/commit/bee1ee7ae5fa6d0eb5bb063358a135a795bc04c9)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix
  `useCommandCollection` not calling `onPageChange` when `reset` changes the
  page, including when `Command.Dialog` resets it on close.

- [#11154](https://github.com/chakra-ui/chakra-ui/pull/11154)
  [`ebb65e3`](https://github.com/chakra-ui/chakra-ui/commit/ebb65e3bc1fbb2dc119ff14ce17e49763e305592)
  Thanks [@inj-src](https://github.com/inj-src)! - Fix `useAsyncList` and
  `useCommandCollection` staying in the loading state when `load` is removed
  while a request is running.

- [#11146](https://github.com/chakra-ui/chakra-ui/pull/11146)
  [`da2c108`](https://github.com/chakra-ui/chakra-ui/commit/da2c1080b6d69427045446517d6a9490983b7d91)
  Thanks [@inj-src](https://github.com/inj-src)! - Fix `createOverlay` promises
  never settling when an open id is opened again or closed twice.

- [#11092](https://github.com/chakra-ui/chakra-ui/pull/11092)
  [`dde99f8`](https://github.com/chakra-ui/chakra-ui/commit/dde99f83a8c8bcdf557ed6baa21b72c14f45bd2d)
  Thanks [@agnibhaproch-source](https://github.com/agnibhaproch-source)! - Fix
  recipe merging mutating the source recipe when both define the same nested
  style.

- [#11118](https://github.com/chakra-ui/chakra-ui/pull/11118)
  [`2a44440`](https://github.com/chakra-ui/chakra-ui/commit/2a44440ddfabcf60ea4f16a73a1291472fe0f32f)
  Thanks [@imssurya](https://github.com/imssurya)! - Fix `TreeView.Node`
  ignoring the `renderBranch` prop. Branch nodes now use `renderBranch` when it
  is given and fall back to `render` otherwise.

- [#11111](https://github.com/chakra-ui/chakra-ui/pull/11111)
  [`83a1e3e`](https://github.com/chakra-ui/chakra-ui/commit/83a1e3ee9489835cf63b11a7e7fe631d25d9a1f1)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix `disabled`
  and `invalid` on `NativeSelect.Root` being ignored inside a `Field.Root`.

- [#11134](https://github.com/chakra-ui/chakra-ui/pull/11134)
  [`9493787`](https://github.com/chakra-ui/chakra-ui/commit/9493787f8e6439a896f692f8a46e6bccd50bfa92)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - -
  **NumberInput**: Fix long values running under the increment and decrement
  buttons. The input now reserves room for the buttons at every size and
  variant, in both LTR and RTL.

- [#11129](https://github.com/chakra-ui/chakra-ui/pull/11129)
  [`3555358`](https://github.com/chakra-ui/chakra-ui/commit/3555358d25d5479d4f16e5519897dec233e5476d)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Update Ark UI to
  v5.40.3.
  - **Rating Group**: Add an `invalid` prop that sets `aria-invalid` on the
    control. It also picks it up from `Field.Root`.
  - **Menu**: Add `initialFocusEl` and `finalFocusEl` to choose which element
    gets focus when the menu opens and closes.
  - **Color Picker**: Add support for the space-separated color syntax, e.g.
    `rgb(255 0 0 / 50%)`.
  - **Combobox**: Add a `highlightedItem` translation for the option announced
    on highlight.
  - **Date Input**: Fix segment labels always being announced in English. They
    now follow `locale`.
  - **Popover, Menu**: Fix opening one popup while another is open closing both.
  - **Combobox, Select, Listbox, Menu**: Fix the page scrolling when the
    highlighted item scrolls into view, and the list jumping to the top while
    its exit animation plays.
  - **Combobox**: Fix the input taking focus when the combobox mounts open
    without `autoFocus`.
  - **Select**: Fix clicking the label opening the hidden native picker in
    Chrome.
  - **Menu**: Fix Enter, Space and the arrow keys opening a disabled menu
    trigger.
  - **Checkbox, Switch**: Fix the hidden input staying toggled when a controlled
    checkbox or switch keeps its value.
  - **Dialog, Drawer, Popover**: Fix the iOS keyboard not opening for the
    initially focused field when the content mounts.
  - **Carousel**: Fix autoplay restarting the page's delay when it resumes on
    the same page.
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

## 3.38.0

### Minor Changes

- [#10883](https://github.com/chakra-ui/chakra-ui/pull/10883)
  [`7c26f1f`](https://github.com/chakra-ui/chakra-ui/commit/7c26f1fad4dcf14e7b97bf23d9b2a8da9d204a44)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - **[New] Command**:
  Add a searchable command menu built on `Combobox` and `Dialog`. It manages its
  own overlay, keyboard navigation, and the `mod+k` shortcut.

  ```tsx
  <Command.Root collection={collection}>
    <Command.Trigger>Open commands</Command.Trigger>
    <Portal>
      <Command.Backdrop />
      <Command.Positioner>
        <Command.Panel>
          <Command.Control>
            <Command.Indicator />
            <Command.Input placeholder="Search commands" />
          </Command.Control>
          <Command.List>
            {collection.items.map((item) => (
              <Command.Item
                key={item.value}
                item={item}
                onSelect={() => runCommand(item.value)}
              >
                <Command.ItemText>{item.label}</Command.ItemText>
              </Command.Item>
            ))}
            <Command.Empty>No commands found</Command.Empty>
          </Command.List>
        </Command.Panel>
      </Command.Positioner>
    </Portal>
  </Command.Root>
  ```

  - Items run their `onSelect` action and close the palette by default. Use
    `closeOnSelect={false}` for nested pages or actions that keep it open.
  - Command runs actions. For a picker with a persistent selection, use Combobox
    or Listbox.
  - Use `useCommand` with `Command.RootProvider` to control the palette from
    anywhere, such as binding a `⌘K` shortcut.
  - Use `Loading`, `Empty`, and `Separator` to represent asynchronous results
    and organize command groups.

- [#10883](https://github.com/chakra-ui/chakra-ui/pull/10883)
  [`7c26f1f`](https://github.com/chakra-ui/chakra-ui/commit/7c26f1fad4dcf14e7b97bf23d9b2a8da9d204a44)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - **Kbd**: Add
  `KbdGroup` to group the keys of a shortcut. Its `size` and `variant` apply to
  every `Kbd` inside. Single keys like `K` now render square.

### Patch Changes

- [`2c2fd7c`](https://github.com/chakra-ui/chakra-ui/commit/2c2fd7c1a510d7bb6f9f3d2bd6450bf2f3c3a13a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Flex, Square,
  Circle**: Fix the array form of the `css` prop being ignored.
  - **createOverlay**: Fix `remove` and `removeAll` leaving promises from
    `open`, `close` and `waitForExit` pending forever. They now resolve with
    `undefined`.
  - **useBreakpoint**
    - Fix always returning `"base"` when the `breakpoints` option is omitted.
    - Fix the `getWindow` option being ignored, which broke media queries in
      iframes and Shadow DOM. This also applies to `useBreakpointValue`.

- [#10928](https://github.com/chakra-ui/chakra-ui/pull/10928)
  [`2e78697`](https://github.com/chakra-ui/chakra-ui/commit/2e78697cb0a9003f6e665b1eb1f0c3e63cf4e48a)
  Thanks [@waterWang](https://github.com/waterWang)! - - **NumberInput**: Fix
  `NumberInput.Control` overflowing into the label when `NumberInput.Label` is
  used inside `NumberInput.Root`. The control is now anchored to the bottom of
  the root and sized to the input height.

- [#11013](https://github.com/chakra-ui/chakra-ui/pull/11013)
  [`244e036`](https://github.com/chakra-ui/chakra-ui/commit/244e03605c2f167b38f9cdf76bdb2e6664759b7f)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix
  `useMediaQuery` ignoring a change to the queries it is given. The effect that
  evaluated and subscribed to the queries only ran on mount, so a query derived
  from state kept reporting the first render's result, and `useBreakpointValue`
  returned the wrong entry once its value object gained or lost a breakpoint.

- [`2c2fd7c`](https://github.com/chakra-ui/chakra-ui/commit/2c2fd7c1a510d7bb6f9f3d2bd6450bf2f3c3a13a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Checkbox Card,
  Radio Card, Slider**: Fix `cursor` token overrides in the theme being ignored.
  - **Theme**: Use `tokens.cursor.disabled` for disabled elements instead of a
    hardcoded `not-allowed`, and `tokens.cursor.option` for Listbox items.
  - **FileUpload**: Fix disabled delete triggers showing an active cursor and
    full-opacity icon.
  - **ScrollArea**: Fix the vertical scrollbar showing when content only
    overflows horizontally, and vice versa.

- [`2c2fd7c`](https://github.com/chakra-ui/chakra-ui/commit/2c2fd7c1a510d7bb6f9f3d2bd6450bf2f3c3a13a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**
  - Fix variants named after a CSS shorthand, such as `rounded`, `bg` or `p`,
    being dropped in `cva` and `sva`.
  - Fix a `!` inside a style value being treated as `!important`, which broke
    values like `content: '"!"'` and `url(/a!b.png)`. Only a trailing `!` or
    `!important` is recognized now.
  - Fix SSR hydration mismatches on `className` caused by the style cache
    ignoring property order.
  - Fix tokens with a value of `0` returning the fallback instead, e.g.
    `useToken("zIndex", "base")`.

- [`676d6cf`](https://github.com/chakra-ui/chakra-ui/commit/676d6cf37386061f4e92e96169b66a9ad58f3419)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Update Ark UI to
  v5.39.3.
  - **Field**: Fix `Field.ErrorText` not being announced by VoiceOver and
    Narrator. It is now linked to the input via `aria-describedby` instead of
    `aria-errormessage`, so tests asserting `toHaveAccessibleErrorMessage`
    should use `toHaveAccessibleDescription`.
  - **Popover**: `Popover.Title` now renders an `h2` instead of a `div`, and its
    ref is typed as `HTMLHeadingElement`.
  - **Listbox, Toggle**: `Listbox.ItemText` and `Toggle.Indicator` now render a
    `span` instead of a `div`, and their refs are typed as `HTMLSpanElement`.
  - **Dialog, Drawer, Popover, Color Picker, Floating Panel**: `initialFocusEl`
    can now return `false` to open without moving focus.
  - **Pagination**: Add `api.type` and `api.getPageUrl(page)`.
  - **Presence**: Fix elements with an exit animation staying mounted forever in
    Safari, invisible but still blocking clicks.
  - **Popover**: Fix `autoFocus={false}` being ignored for modal popovers.
  - **Popover, Select, Menu**: Fix a stylesheet `z-index` on the positioner
    being ignored.
  - **Floating Panel**: Fix `strategy="absolute"` placing the panel outside its
    boundary, and the panel not following its boundary when an ancestor scrolls.
  - **Listbox**: Fix Shift+click range selection anchoring on the highlighted
    item instead of the clicked one.
  - **Tabs**: Fix programmatic tab selection triggering link navigation.
  - **Toaster**: Fix `dir` and `getRootNode` being ignored.
  - **Progress**: Fix the formatter not updating when `formatOptions` changes.
  - **Splitter**: Fix slow dragging in large documents.
  - Fix inline style values containing semicolons, such as data URLs, being cut
    off when props merge.
  - Fix an `Illegal invocation` error on setup when a tool like Storybook has
    replaced `HTMLElement.prototype.focus`.

- [#11048](https://github.com/chakra-ui/chakra-ui/pull/11048)
  [`66a22d2`](https://github.com/chakra-ui/chakra-ui/commit/66a22d25d659b73e494e9cfd676c7577953e9ab7)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Update Ark UI to
  v5.40.0.
  - **Combobox**: Add a `loading` prop that sets `aria-busy` on the list and
    holds back the empty state while loading. The content stays visible while
    loading, so a loading indicator shows even when there are no items.
  - **Combobox, Menu**: Add `modifiers` to the `onSelect` details, and call
    `onSelect` when a link item is modifier-clicked.
  - **Pagination**: Items and triggers render as anchors when `type="link"`.
  - **Pin Input**: Fix keystrokes going into the hidden input after a blocked
    native `required` validation. Focus now moves to a visible input.
  - **Steps**: Add `data-current`, `data-complete` and `data-incomplete` to the
    item, and move `aria-current="step"` to the trigger.
  - **Field**: Fix helper and error text not being announced on Select, Tags
    Input, Color Picker, File Upload, Rating Group and Pin Input.
  - **File Upload**: Fix `Field.Root readOnly` not making the file upload
    read-only.
  - **Toast**: Move focus to the next toast when a focused toast is dismissed.
  - **Overlays**: Fix <kbd>Escape</kbd> not closing content right after it
    opens, and floating content flashing at the top-left on first open.

## 3.37.0

### Minor Changes

- [#10877](https://github.com/chakra-ui/chakra-ui/pull/10877)
  [`afc8b48`](https://github.com/chakra-ui/chakra-ui/commit/afc8b4898868f0cf93696ce3d6f6f980ceb7c8ce)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - **[New]
  DateInput**: Add a segmented date field for typing dates without a calendar.

  ```tsx
  import { DateInput } from "@chakra-ui/react"
  ```

  ```tsx
  <DateInput.Root>
    <DateInput.Label />
    <DateInput.Control>
      <DateInput.Segments />
    </DateInput.Control>
    <DateInput.HiddenInput />
  </DateInput.Root>
  ```

  Each part of the date is its own keyboard-navigable segment, ordered and
  formatted by `locale`. Supports `selectionMode="range"`, `min`/`max`, and
  `granularity` with `formatter` for time-only input.

- [#10939](https://github.com/chakra-ui/chakra-ui/pull/10939)
  [`7b027d4`](https://github.com/chakra-ui/chakra-ui/commit/7b027d44d0ab0a1eca0d7ef2982203c13042ed5d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Accordion,
  Collapsible, Dialog, Drawer, TreeView**: Add `hideMode` to choose how content
  that stays mounted is hidden when closed. The default, `"display-none"`, uses
  the `hidden` attribute and keeps effects running, so a video keeps playing and
  a subscription stays open while closed. `"activity"` uses React 19 `Activity`
  to pause those effects instead.

  ```tsx
  <Dialog.Root hideMode="activity" />
  ```

  It only applies while the content stays mounted. `unmountOnExit` removes the
  tree on close, so `hideMode` never runs.
  - **Dialog, Drawer**: Add `data-autofocus` and `data-no-autofocus` to pick
    what gets focus when the overlay opens, without reaching for
    `initialFocusEl` and a ref. Mark chrome like the close button to skip it, or
    mark the real target directly.

    ```tsx
    <Dialog.Content>
      <Dialog.CloseTrigger data-no-autofocus />
      <input data-autofocus />
      <button>Save</button>
    </Dialog.Content>
    ```

    Focus goes to `initialFocusEl`, then `[data-autofocus]`, then the first
    tabbable element without `[data-no-autofocus]`, then the content root.

  - **NumberInput**: Add `largeStep` and `smallStep` for keyboard stepping. Hold
    `Shift` for `largeStep`, `Alt` for `smallStep`. They default to `10 * step`
    and `step / 10`, which is what the arrow keys already did, so existing
    inputs behave the same until you set them.

    ```tsx
    <NumberInput.Root step={1} largeStep={20} smallStep={0.5} />
    ```

  - **Slider**: Add `largeStep`, applied on `Shift` and on `PageUp`/`PageDown`.
    Defaults to `10 * step`, matching the previous behavior.
  - **FocusTrap**: Add `persistentElements` to keep portalled content inside the
    trap when it isn't reachable through `aria-controls` or `aria-expanded`.
    Pass getters so the elements resolve lazily, after they mount.

    ```tsx
    <FocusTrap
      persistentElements={[() => document.getElementById("toast-region")]}
    />
    ```

  - **Toast**: `createToaster` now takes a content type parameter, so `title`
    and `description` can be something other than `ReactNode`. It still defaults
    to `ReactNode`.

    ```tsx
    interface Content {
      id: string
      text: string
    }

    const toaster = createToaster<Content>({ placement: "top-end" })
    toaster.create({ title: { id: "save", text: "Saved" } })
    ```

- [#10676](https://github.com/chakra-ui/chakra-ui/pull/10676)
  [`8af2836`](https://github.com/chakra-ui/chakra-ui/commit/8af2836bf80d8b4c4906123bed659cd276826a32)
  Thanks [@isBatak](https://github.com/isBatak)! - **createOverlay**: Add a
  `TReturn` generic so awaiting `open()` returns the value passed to `close()`
  instead of `any`.

  ```ts
  interface DialogResult {
    message: string
  }

  const dialog = createOverlay<DialogProps, DialogResult>(Component)

  const result = await dialog.open("id", props)
  if (result) {
    console.log(result.message)
  }
  ```

  `TReturn` defaults to `unknown`, so untyped `open()` calls may need narrowing
  now. The result can also be `undefined`, since `close(id, value)` doesn't
  require a value.

- [#10949](https://github.com/chakra-ui/chakra-ui/pull/10949)
  [`1f28ce9`](https://github.com/chakra-ui/chakra-ui/commit/1f28ce9b289cf501a9b1ddfadf7272c4f67a24e2)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - **Updated Ark UI
  to v5.39.0**

  Relevant additions and improvements:
  - **Overlays & Collapsible**: New `hideMode` prop controls how kept-mounted
    content is hidden when closed (`'display-none'` or `'activity'` for
    React 19)

    > Affects Dialog, Drawer, Popover, Accordion, TreeView, and related
    > components

  - **Number Input & Slider**: Added configurable keyboard stepping with
    `largeStep` and `smallStep` props for Number Input, and `largeStep` for
    Slider
  - **Dialog & Drawer**: New `data-autofocus` and `data-no-autofocus` attributes
    for managing focus when overlays open
  - **Focus Trap**: Added `persistentElements` option to treat portalled content
    as part of the trap
  - **Presence**: New `onEnterComplete` callback for when enter animations
    finish (mirrors existing `onExitComplete`)

    > Affects Color Picker, Combobox, Date Picker, Dialog, Drawer, Floating
    > Panel, Hover Card, Menu, Popover, Select, Tooltip, and Tour

  - **Date Input & Date Picker**: Improved locale support for native numerals,
    better constraint handling, and timezone fixes
  - **Select, Menu, Combobox, Listbox**: Fixed keyboard navigation issues and
    hover highlight behavior
  - **Various fixes**: Fieldset re-rendering loops, Next.js 15 production
    builds, Escape dismissal timing, focus visible state, form submission
    handling, and more

### Patch Changes

- [#10951](https://github.com/chakra-ui/chakra-ui/pull/10951)
  [`c16188f`](https://github.com/chakra-ui/chakra-ui/commit/c16188fa0bc8ca431e2163249a185b49e1135876)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - Fix
  `Dialog.ActionTrigger` and `Drawer.ActionTrigger` ignoring the `onClick`
  handler passed to them. The handler now runs before the dialog closes

- [#10939](https://github.com/chakra-ui/chakra-ui/pull/10939)
  [`7b027d4`](https://github.com/chakra-ui/chakra-ui/commit/7b027d44d0ab0a1eca0d7ef2982203c13042ed5d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix Next.js 15
  production builds failing to compile with
  `Attempted import error: 'Activity' is not exported from 'react'`. React's
  optional `Activity` export was imported statically, so webpack rejected it
  even on React versions that expose it at runtime. It now resolves at runtime
  and falls back to `display-none` when the React build doesn't expose it
  - **Menu**: Fix `Menu.ContextTrigger` flashing at the top-left corner on the
    first right-click, and long-press context menus on touch opening stuck at
    `(0,0)`. The positioner reported a placement before one had been computed,
    which skipped the off-screen guard that hides it until the anchor point is
    known. Long-press had a second cause, it never triggered a reposition on
    open
  - **Dialog, Drawer, Menu, Popover**: Fix `Escape` being ignored right after an
    overlay opens. Handlers registered a frame late, so the overlay was painted
    and focus-trapped before it could listen. Under CPU load that gap grew well
    past one frame and swallowed the keypress
  - **Dialog, Drawer, Popover**: Fix a closing overlay pulling focus back from
    an element your app focused in the meantime, such as a second dialog opened
    right after closing the first. Closing a nested overlay no longer throws
    when the outer container has no connected focusable element, and the focus
    ring now shows on the returned-to element after you close with `Escape`
  - **Dialog, Drawer**: Fix the page still scrolling behind an open overlay on
    layouts where `<html>` is the scroll container. The scroll lock targeted
    `<body>`, so nothing was locked
  - **Popover**: Fix tabbing out of portalled content looping back into the
    content when the trigger was the last tabbable element on the page. Focus
    now moves to the next tabbable element after the trigger
  - **Combobox, Listbox, Menu, Select**: Fix keyboard navigation losing or
    moving the highlighted item while the pointer rests over scrollable content.
    Scrolling an item into view moved the content under the cursor, and the
    resulting `pointerleave` counted as a real hover
  - **DateInput**
    - Fix segment text lagging a keystroke behind when you type over an already
      committed date, and in-progress edits being dropped while focus caught up
      after auto-advance. Fast typing and `ArrowUp`/`ArrowDown`/`Home`/`End` now
      land on the segment you're editing
    - Fix `CalendarDate` and `CalendarDateTime` values shifting by your local
      UTC offset when you pass a custom `formatter` without a `timeZone`. A
      wall-clock value round-trips unchanged
    - Accept your locale's native numerals when typing, not just ASCII digits.
      Covers Arabic-Indic `٠-٩` and Devanagari `०-९`
  - **DatePicker**
    - Fix `minView`, `maxView`, and `defaultView` being ignored when resolving
      the initial view, which was hardcoded to day through year
    - Fix `defaultOpen` overriding `open`, which let a controlled picker open
      against its own prop
    - Fix disabled and read-only pickers still reacting to cell clicks, the
      clear trigger, and presets. Read-only pickers keep roving-focus
      navigation, disabled pickers drop out of the tab order
    - Fix `maxSelectedDates` not being enforced on month and year cells in
      `multiple` mode
    - Fix keyboard range selection drifting from pointer behavior. Picking a
      third date restarts the range, and reopening with only a start date
      resumes it instead of restarting
    - Fix `translations` requiring every message. It's now `Partial`, so you can
      override one message and let the rest fall back to the defaults
    - Fix the view trigger's `aria-label` naming the wrong view, and announce
      dates inside a range as "In range" instead of the generic "Choose"
    - Accept your locale's native numerals when typing, not just ASCII digits
  - **NumberInput**
    - Fix `api.setValue` throwing when you pass a number and `formatOptions` is
      set
    - Fix `Cmd`/`Ctrl` with arrow keys producing values off the `step` grid
  - **Slider**: Fix `Cmd`/`Ctrl` with arrow keys producing values off the `step`
    grid
  - **TagsInput**
    - Fix an XSS vector in the hidden element that measures input width. It set
      the tag value with `innerHTML`, so a value containing markup was parsed
      and could execute. It now uses `textContent`
    - Fix native form submit so `FormData` reflects the current tags. The hidden
      input kept its initial value after you added, removed, or cleared tags
  - **Checkbox, RadioGroup, Switch**: Fix clicking a label adding
    `data-focus-visible` to the control. Activating the label briefly moved
    focus to an overlay container, which was read as virtual focus
  - **Fieldset**: Fix `Fieldset.Root` re-rendering whenever its subtree mutated,
    even when helper and error text were unchanged
  - **FloatingPanel**: Fix closing a panel leaving it on the stack, so the next
    panel now becomes topmost, and fix stack order not applying to the
    positioner, so focusing a panel raises it above its siblings
  - **QrCode**: Fix `getDataUrl()` and the download trigger dropping the
    overlay, so a logo or badge placed over the code went missing from the
    export
  - **Toast**: Fix a height flicker when expanding the stack in overlap mode.
    Heights are measured without the `scale` transform applied
  - **ColorPicker**: Fix the channel input committing a partial value when you
    press `Enter` to confirm an IME composition
  - **Splitter**
    - Fix collapsed panels sizing to `minSize` instead of `collapsedSize`, and
      fix keyboard resizing breaking when a resize trigger got focus while
      hovered
    - Fix the resize trigger matching `:focus-visible` after a pointer drag. It
      still takes focus, so keyboard resizing keeps working, but no longer shows
      the focus ring
  - **Steps**
    - Fix `Steps.NextTrigger` and `Steps.PrevTrigger` submitting an ancestor
      form on click. They carried no `type`, so they defaulted to
      `type="submit"`
    - Fix `Steps.RootProvider` rendering its children twice
  - **Marquee**: Fix scroll speed depending on content width. Duration now comes
    from the content size and the actual translation distance, so `speed`
    matches real pixel speed even when the content is narrower than the viewport

- [#10908](https://github.com/chakra-ui/chakra-ui/pull/10908)
  [`c6516a1`](https://github.com/chakra-ui/chakra-ui/commit/c6516a12ef0ab83155a37dbc475f156f10ea0927)
  Thanks [@akahoshi1421](https://github.com/akahoshi1421)! - - Fix
  `Tag.CloseTrigger`, `ActionBar.SelectionTrigger`, `Dialog.ActionTrigger`,
  `Drawer.ActionTrigger` missing `type="button"`, causing unintended form
  submission when used inside a `<form>`

- [#10919](https://github.com/chakra-ui/chakra-ui/pull/10919)
  [`76bb1dc`](https://github.com/chakra-ui/chakra-ui/commit/76bb1dc9f6513661433942f7e04292d7418c76c3)
  Thanks [@Aditya30december2003](https://github.com/Aditya30december2003)! - Fix
  semantic `i` and `em` elements not rendering in italics when preflight is
  enabled.

- [`065f71c`](https://github.com/chakra-ui/chakra-ui/commit/065f71ceaf0bb1aab818abe29d7f6a205c82f2aa)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix `TreeView`
  `--tree-indentation: 0px` not fully removing nested indentation
  - `--tree-indentation` is now the full per-level indent
    (`indent-size + half icon-size`). Custom non-zero values no longer get an
    extra half-icon offset on top
  - Remove internal `--tree-icon-offset` variable from the recipe

- [#10938](https://github.com/chakra-ui/chakra-ui/pull/10938)
  [`6948541`](https://github.com/chakra-ui/chakra-ui/commit/6948541646bff05bb89a292f71eb8da1b0a707b4)
  Thanks [@waterWang](https://github.com/waterWang)! - - **RadioCard**: Fix the
  `outline` variant losing its border width when a card is both checked and
  disabled. The checked ring is an inset box-shadow, which `itemControl`'s
  disabled background painted over

## 3.36.1

### Patch Changes

- [#10868](https://github.com/chakra-ui/chakra-ui/pull/10868)
  [`f32a160`](https://github.com/chakra-ui/chakra-ui/commit/f32a160162ba9523f93080587df086a99ca5bfdc)
  Thanks [@WahabKhan7528](https://github.com/WahabKhan7528)! -
  **OverlayManager**: add has() method to createOverlay return

- [#10885](https://github.com/chakra-ui/chakra-ui/pull/10885)
  [`e503f8d`](https://github.com/chakra-ui/chakra-ui/commit/e503f8d9f403b7dac71ee586857037d791e7ee8c)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - Bleed: Fix
  incorrect css prop application

- [`129c50f`](https://github.com/chakra-ui/chakra-ui/commit/129c50ff9be80fa4ad5cc0a39b6cff8a20609c42)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where the
  checked ring of `RadioCard` and `CheckboxCard` (outline variant) gets clipped
  when a parent has `overflow: hidden|auto|scroll`. The ring is now drawn with
  an inset shadow instead of an outer shadow.

- [#10859](https://github.com/chakra-ui/chakra-ui/pull/10859)
  [`6f10270`](https://github.com/chakra-ui/chakra-ui/commit/6f102700bdf5fd4e61971db77e65f1516ce8ab38)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - Checkmark: Fix
  incorrect css prop application

- [#10884](https://github.com/chakra-ui/chakra-ui/pull/10884)
  [`e7431f1`](https://github.com/chakra-ui/chakra-ui/commit/e7431f1c9e05cb698492c65c6d72aca2e8c1151c)
  Thanks [@sanjibani](https://github.com/sanjibani)! - - Docs: fix
  `Stack.Separator` references in the v3 migration guide. The standalone
  `Separator` component is now used in both the `StackDivider` and `Stack Props`
  examples.

- [`0fe3055`](https://github.com/chakra-ui/chakra-ui/commit/0fe305592d90bf943b27b7a40668e4bf1648cb29)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix error when
  merging recipes (e.g. composing a recipe-based component through the `chakra`
  factory). Recipe merging now normalizes compiled and raw configs before
  combining them, and no longer throws or mutates the source configs.

- [#10879](https://github.com/chakra-ui/chakra-ui/pull/10879)
  [`e882dc0`](https://github.com/chakra-ui/chakra-ui/commit/e882dc0e714be7d37d7a1fd93fce8ed08fe7905d)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - Float: Fix
  incorrect css prop application

- [`2ed9026`](https://github.com/chakra-ui/chakra-ui/commit/2ed9026862cf1d816e981746d723256bcbd59159)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add a default
  `minSize` of `{ width: 240, height: 100 }` to `FloatingPanel.Root` to prevent
  the panel from being resized to zero. Pass your own `minSize` to override it.

- [#10863](https://github.com/chakra-ui/chakra-ui/pull/10863)
  [`b5de5e2`](https://github.com/chakra-ui/chakra-ui/commit/b5de5e246bdecfeb9326c301c3cc397cc2cd676d)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - Image: Fix
  custom `className` removing the base `chakra-image` class

- [#10873](https://github.com/chakra-ui/chakra-ui/pull/10873)
  [`c4e79c1`](https://github.com/chakra-ui/chakra-ui/commit/c4e79c122a6500f5f68f1c00a826c315a808d511)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - Fix issue where
  `LinkOverlay` dropped the `rel` attribute instead of forwarding it to the
  rendered anchor.

- [`0fe3055`](https://github.com/chakra-ui/chakra-ui/commit/0fe305592d90bf943b27b7a40668e4bf1648cb29)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve render
  performance of recipe components (`Button`, `Badge`, `Skeleton`, etc.) in
  large lists and tables.
  - Cache compiled recipes per system instead of per component instance.
  - Memoize variant style resolution so results are referentially stable.
  - Drop the per-instance `structuredClone` of recipe configs.

  In benchmarks, repeated variant resolution is ~70-90x faster and
  compile+resolve ~30x faster. No public API changes.

- [#10860](https://github.com/chakra-ui/chakra-ui/pull/10860)
  [`f53e46a`](https://github.com/chakra-ui/chakra-ui/commit/f53e46a182cac5b6018596cc5da965af4416ac71)
  Thanks [@dfedoryshchev](https://github.com/dfedoryshchev)! - - WrapItem: Fix
  incorrect css prop application

## 3.36.0

### Minor Changes

- [#10752](https://github.com/chakra-ui/chakra-ui/pull/10752)
  [`1ef5800`](https://github.com/chakra-ui/chakra-ui/commit/1ef580069c1a6c0cc3dd03f6edab52d98dac14b2)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - **[New]
  FloatingPanel**: Add draggable, resizable floating panel component

  ```tsx
  import { FloatingPanel } from "@chakra-ui/react/floating-panel"
  ```

  ```tsx
  <FloatingPanel.Root>
    <FloatingPanel.Trigger />
    <FloatingPanel.Positioner>
      <FloatingPanel.Content>
        <FloatingPanel.Header>
          <FloatingPanel.DragTrigger>
            <FloatingPanel.Title />
          </FloatingPanel.DragTrigger>
          <FloatingPanel.Control>
            <FloatingPanel.StageTrigger />
            <FloatingPanel.CloseTrigger />
          </FloatingPanel.Control>
        </FloatingPanel.Header>
        <FloatingPanel.Body />
        <FloatingPanel.ResizeTriggers />
      </FloatingPanel.Content>
    </FloatingPanel.Positioner>
  </FloatingPanel.Root>
  ```

- [#10847](https://github.com/chakra-ui/chakra-ui/pull/10847)
  [`238e20a`](https://github.com/chakra-ui/chakra-ui/commit/238e20a41a3e8f750bad555d56a1b23fa3de84d8)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Update Ark UI to
  v5.37.2
  - **Splitter**: Accept CSS units (`px`, `em`, `rem`, `vh`, `vw`) for size
    props, add per-panel `resizeBehavior` (`"preserve-pixel-size"`), and fix
    focus not moving to a resize trigger on click.
  - **Color Picker, Combobox, Date Picker, Hover Card, Menu, Popover, Select,
    Tooltip**: Add `data-side` to placement-aware parts for placement-based
    styling.
  - **Accordion**: Remove redundant `aria-disabled` from item triggers.
  - **Color Picker**: Fire `onValueChangeEnd` when picking a color with the
    EyeDropper API.
  - **Combobox**: Don't submit the form on `Enter` when an item is highlighted
    or the value is rejected by `allowCustomValue: false`.
  - **Date Picker**: Fix range-mode clear not resetting active/hovered state,
    the native month/year select inside modals (Firefox), and
    `outsideDaySelectable` hover changing the visible month.
  - **Dialog, Hover Card, Menu, Popover, Tooltip**: Fix shared custom trigger
    elements being ignored, and trigger lookups in shadow DOM.
  - **Dialog, Popover**: Fix the page being left uninteractive after closing in
    React 19 Strict Mode.
  - **Number Input**: Fix blur behavior when the input is cleared and `min` is
    greater than `0`.
  - **Pin Input**: Fix `data-filled` being set on every input on first render.
  - **Tabs**: Update the indicator when the tab list resizes (responsive
    reflow).

### Patch Changes

- [`43a016d`](https://github.com/chakra-ui/chakra-ui/commit/43a016d32f470b14bbfb0d0a7c83075902feee5e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Remove the
  DatePicker input `_placeholder` override so placeholders use the same global
  `*::placeholder` styling as `Input`.

- [`82b26be`](https://github.com/chakra-ui/chakra-ui/commit/82b26bea60f49450522354474fa5b1811095c3bb)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Use
  `focusVisibleRing` instead of `focusRing` on `Link` so the focus ring shows
  only for `:focus-visible`, not on mouse click.

- [`1bbdd86`](https://github.com/chakra-ui/chakra-ui/commit/1bbdd8608cbd6b5c1b34b1eea3b1989b8a1dd6b4)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix recipe
  definition types so `defaultVariants` accepts variant keys when using the
  broad `RecipeDefinition` type.

- [`06b5f02`](https://github.com/chakra-ui/chakra-ui/commit/06b5f022dbe16a2285437465340871b975c34dfb)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix
  `system.token()` returning dark-mode resolved values for semantic tokens with
  light/dark conditions instead of the semantic CSS variable reference.

  Also fix token dictionary bookkeeping for semantic tokens without a base value
  so lookup maps stay in sync after empty tokens are removed.

- [#10799](https://github.com/chakra-ui/chakra-ui/pull/10799)
  [`7a97cf9`](https://github.com/chakra-ui/chakra-ui/commit/7a97cf9f359373ca577374881ba2c6ba6770cebe)
  Thanks [@cyphercodes](https://github.com/cyphercodes)! - Fix token dictionary
  lookups to preserve semantic token condition metadata when using `getByName`.

- [#10801](https://github.com/chakra-ui/chakra-ui/pull/10801)
  [`27e0489`](https://github.com/chakra-ui/chakra-ui/commit/27e048996062c642c3b7417879fe299ca266eef2)
  Thanks [@doz13189](https://github.com/doz13189)! - Fix: normalize nested token
  overrides when merging default theme

  When merging a custom token into the default theme, token normalization could
  stop at the category level (for example `colors`) and prevent promoting flat
  tokens to `DEFAULT`. This change updates the merge logic so adding nested
  overrides like `colors.black.100` correctly moves the original `colors.black`
  value to `DEFAULT` and resolves nested tokens.

  Fixes: [#10800](https://github.com/chakra-ui/chakra-ui/issues/10800)

## 3.35.0

### Minor Changes

- [`1b1f545`](https://github.com/chakra-ui/chakra-ui/commit/1b1f545aeb753131f4f8c296c9edfade6b09094e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **Pagination**:
  Allow `format` prop in `Pagination.PageText` to accept a function for i18n
  support.

  ```tsx
  <Pagination.PageText
    format={({ page, totalPages }) => `Page ${page} de ${totalPages}`}
  />
  ```

### Patch Changes

- [`d041e10`](https://github.com/chakra-ui/chakra-ui/commit/d041e108d28b77524b302ac6389bee0fb06b6c6f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Bump
  `@ark-ui/react` to `5.36.0` (from `^5.34.1`)
  - **Accordion**: Fix missing `data-focus` on item trigger props.
  - **Carousel**: Fix issue with controlled carousel inside dialog, navigation
    transformed containers, scroll drift, and page sync with indicators.
  - **ColorPicker**: Fix vertical slider orientation on pointer updates.
  - **Combobox**: VoiceOver announces highlighted options on Apple devices via a
    live region
  - **Dialog, Popover, HoverCard**: Add support for multiple triggers sharing
    one dialog instance.
  - **Field**: `Field.Item` and `target` on `Field.Root` for multi-control
    fields (re-exported as `FieldItem` / `Field.Item`).
  - **FileUpload**: Reject duplicate files with `FILE_EXISTS`.
  - **Listbox**: `keyboardPriority` for Home/End and arrows; `highlightFirst`,
    `highlightLast`, `highlightNext`, `highlightPrevious`.
  - **Menu**: `aria-expanded` when closed; submenu hover “diagonal” flash fix;
    multiple triggers.
  - **PinInput**: Deletion and focus behavior, Home/End, `enterKeyHint`,
    `autoSubmit`, `sanitizeValue`.
  - **Popover**: Add support for `translations`; `finalFocusEl` and
    `restoreFocus` props.
  - **TagsInput**: `allowDuplicates`; `sanitizeValue`; `enterKeyHint` on mobile.

- [`3da73c3`](https://github.com/chakra-ui/chakra-ui/commit/3da73c35b6eb4dcef919967d9e654682603dcd89)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Export missing
  `datePickerSlotRecipe` from slot recipes

- [#10721](https://github.com/chakra-ui/chakra-ui/pull/10721)
  [`d2b7dec`](https://github.com/chakra-ui/chakra-ui/commit/d2b7decc32f3c99ebda1492731f7e72c6189f11b)
  Thanks [@isBatak](https://github.com/isBatak)! - Improve `useBreakpoint` and
  `useBreakpointValue` types with `BreakpointName`

- [`6bad1b7`](https://github.com/chakra-ui/chakra-ui/commit/6bad1b7f67fe6ef5e5421947edd513b9956c51ff)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - -
  **createOverlay**: Fix `document.body` scroll lock and `pointer-events` not
  being restored when overlays are used under React `StrictMode`.

- [`16f8329`](https://github.com/chakra-ui/chakra-ui/commit/16f8329acccb105f1481dcaf2dabec7b0278206e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**: Fix
  `isCssUnit` utility to reject malformed values like `1a5rem` and `1-5rem` by
  properly escaping the decimal point in the length regex.

- [`e9f04d4`](https://github.com/chakra-ui/chakra-ui/commit/e9f04d4a6dad093852b924883b55e4c257ca0c22)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Dialog,
  Drawer**: Fixed the panel sometimes showing behind the dimmed overlay when
  opening and closing quickly or with certain global z-index styles on the page.

- [`39e3db3`](https://github.com/chakra-ui/chakra-ui/commit/39e3db3eb56ebc37a444a6ae3f1e2a1b95d27605)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System /
  Tokens**: Fix array shorthand for fonts, shadows, gradients, animations, and
  easings (no longer mistaken for responsive arrays).

- [`5f30ddb`](https://github.com/chakra-ui/chakra-ui/commit/5f30ddb61ddf6bce324ea06ba640fe97e6b1e61d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Hooks**: Fix
  `usePrevious` to use a React 19-safe state-based implementation and compare
  values with `Object.is` for correct `NaN`/`-0` behavior.

- [#10765](https://github.com/chakra-ui/chakra-ui/pull/10765)
  [`a7c1ffb`](https://github.com/chakra-ui/chakra-ui/commit/a7c1ffbf040c8d876bf9986495d4b4fbcd942271)
  Thanks [@rusty-jnr](https://github.com/rusty-jnr)! - Fix date picker calendar
  popup clipping constrained by available height

- [#10675](https://github.com/chakra-ui/chakra-ui/pull/10675)
  [`a98e042`](https://github.com/chakra-ui/chakra-ui/commit/a98e042f1b549b00272daa7289a16007e02526c9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **Theme /
  KeyFrames**: Add CSS variable overrides for slide keyframe distances
  (`slide-from-*` and `slide-to-*`), for example:

  ```tsx
  <Box
    css={{
      animation: "slide-from-top 200ms ease-out",
      "--slide-from-top-distance": "1rem",
    }}
  />
  ```

- [#10781](https://github.com/chakra-ui/chakra-ui/pull/10781)
  [`581c7d1`](https://github.com/chakra-ui/chakra-ui/commit/581c7d12f0e18472b55565f43d8c233afdbea113)
  Thanks [@CerealeZ](https://github.com/CerealeZ)! - - GridItem: Fix incorrect
  css prop application

- [`c53f298`](https://github.com/chakra-ui/chakra-ui/commit/c53f298296437596182193c369c92966a2dcc52e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System / Global
  CSS**: Fix an issue where responsive array values in `globalCss` selector
  rules (for example `#id` or `.class`) were serialized incorrectly instead of
  generating responsive breakpoint styles.

## 3.34.0

### Minor Changes

- [#10597](https://github.com/chakra-ui/chakra-ui/pull/10597)
  [`f11219d`](https://github.com/chakra-ui/chakra-ui/commit/f11219da7f20a9c0fce062a5d2d49b87313c43c5)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - - **[New]
  DatePicker**: Add new datepicker component for date selection

### Patch Changes

- [`94517fa`](https://github.com/chakra-ui/chakra-ui/commit/94517fa02e817d4bc8f58e5f859bedfaecf77462)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix export gaps for
  Ark UI components:
  - **Select**: Expose `Select.List` component (for virtualization support)
  - **Combobox**: Export `ComboboxSelectionDetails` type (as
    `Combobox.SelectionDetails` in namespace)
  - **Listbox**: Export `ListboxScrollToIndexDetails`,
    `ListboxSelectionDetails`, `ListboxSelectionMode` types (as
    `Listbox.ScrollToIndexDetails`, `Listbox.SelectionDetails`,
    `Listbox.SelectionMode` in namespace)
  - **Menu**: Export `MenuValueChangeDetails` type (as `Menu.ValueChangeDetails`
    in namespace)

- [`be18f13`](https://github.com/chakra-ui/chakra-ui/commit/be18f13c10c5c776ace35b3c4af11af7e5463140)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix TypeScript
  error when passing `ref` to `CheckboxGroup`.

- [`0aa89d0`](https://github.com/chakra-ui/chakra-ui/commit/0aa89d059b2577dc46c9d135158e226f329bfdca)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix `globalCss`
  silently ignoring element selectors that match utility shorthands (e.g. `p`,
  `m`, `h`, `w`).

  Previously, `p: { margin: '0 0 1em' }` in `globalCss` was treated as the
  `padding` utility instead of a `<p>` element selector, causing the styles to
  be silently dropped.

- [`59bf8f6`](https://github.com/chakra-ui/chakra-ui/commit/59bf8f6a63ba70481160556f16113deb143c34f5)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Field**: Fix
  `Field.ErrorIcon` default size so it stays aligned with error text instead of
  expanding when the error area is full width.

## 3.33.0

### Minor Changes

- [`60a0a8b`](https://github.com/chakra-ui/chakra-ui/commit/60a0a8b99b545d0cf9064f31c80e5769137d7662)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Checkbox**:
  Fixed individual checkbox props being overridden by `CheckboxGroup` when
  rendering
  - **Color Picker**: Fixed color not updating when selecting black shades in
    controlled mode
  - **Dialog/Popover**: Fixed issue where closing nested dialogs/popovers would
    incorrectly close parent layers
  - **Menu**: Fixed glitchy submenu behavior when hovering between trigger items
    quickly
  - **Number Input**: Fixed cursor positioning issues after clicking label or
    scrubbing
  - **Pagination**: Fixed next trigger not being disabled when count is 0
  - **Scroll Area**: Added overflow CSS variables for scroll fade effects
    (`--scroll-area-overflow-{x,y}-{start,end}`)
  - **Slider**:
    - Added `thumbCollisionBehavior` prop to control collision handling between
      thumbs (none, push, swap)
    - Fixed thumb drag behavior from edge in `thumbAlignment="contain"` mode
  - **Steps**: Added validation support with `isStepValid`, `isStepSkippable`,
    and `onStepInvalid` props
  - **Switch**: Fixed `api.toggleChecked()` not working
  - **Tags Input**: Added `placeholder` prop that shows when no tags exist
  - **Textarea**: Fixed change event not being emitted after clearing controlled
    textarea
  - **Tooltip**: Added `data-instant` attribute for instant animations when
    switching between multiple tooltip triggers
  - **Tree View**: Fixed initial focus when first node/branch is disabled

### Patch Changes

- [`2b8360b`](https://github.com/chakra-ui/chakra-ui/commit/2b8360bd18f0dba0619ad43e4bef73992f3c8c3f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **CodeBlock**: Fix
  overlay and floating elements scrolling out of view when horizontally
  scrolling long code lines.

## 3.32.0

### Minor Changes

- [#10590](https://github.com/chakra-ui/chakra-ui/pull/10590)
  [`4b65195`](https://github.com/chakra-ui/chakra-ui/commit/4b651950cc34fb195378e5872e166ee5c417631f)
  Thanks [@kalisaNkevin](https://github.com/kalisaNkevin)! - Add new Marquee
  component

### Patch Changes

- [`0b15d10`](https://github.com/chakra-ui/chakra-ui/commit/0b15d10c34f3ed8e51ad66121429d3afc5b5ee92)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Styled
  System**: Fixed backdrop blur not applying when using `backdropFilter="auto"`
  with `backdropBlur`. This now works as expected:

  ```tsx
  <Dialog.Backdrop backdropFilter="auto" backdropBlur="md" />
  ```

- [`7f30a7b`](https://github.com/chakra-ui/chakra-ui/commit/7f30a7b7eebae236b55fe639a202bbf354677143)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fixed issue where
  `useBreakpointValue` does not respect `base` value during SSR.

- [`11c2004`](https://github.com/chakra-ui/chakra-ui/commit/11c2004a67857fd0084c04035a46bd2da3651fef)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fixed
  collapse-width keyframe animating `height` instead of `width`. The keyframe
  now correctly animates the width property for horizontal collapse transitions.

- [`a871bc5`](https://github.com/chakra-ui/chakra-ui/commit/a871bc5d70cd66f4f7df16b581afdd26d6bcfd0f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `Dialog` appears below `Popover` when triggered from within it.

  Unified z-index for overlay components (`Dialog`, `Drawer`, `Menu`,
  `HoverCard`) to use `zIndex.popover` and `--layer-index` for proper stacking.

## 3.31.0

### Minor Changes

- [`756b385`](https://github.com/chakra-ui/chakra-ui/commit/756b3858b6c6758ca175ccc9746d559e12aee035)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **ActionBar**
  - Add `placement` variant to configure bar position: `bottom`, `bottom-start`,
    `bottom-end`
  - Add `--action-bar-offset` CSS variable to configure offset from edges

### Patch Changes

- [`4fcf302`](https://github.com/chakra-ui/chakra-ui/commit/4fcf302e60cf1e6f397ea2a85d59b59da47de650)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **ColorPicker,
  Select, Combobox**: Fix z-index stacking when used inside dialogs
  - **Theme**: Export the `listboxSlotRecipe` slot recipe

- [#10512](https://github.com/chakra-ui/chakra-ui/pull/10512)
  [`cc0d202`](https://github.com/chakra-ui/chakra-ui/commit/cc0d202fa2355cc17d7b7f8f4c6adaeeaf120654)
  Thanks [@teunlao](https://github.com/teunlao)! - **cva**: Normalize base
  styles to prevent shorthand properties from overwriting variant styles

- [`cac7cb0`](https://github.com/chakra-ui/chakra-ui/commit/cac7cb011caee9141b372be4fe323f304c850171)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix menu content
  background not rendering by using full token path for CSS variable

- [`4364995`](https://github.com/chakra-ui/chakra-ui/commit/436499514239bfdaa81784e6e2195787ea729d06)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix `SkeletonText`
  duplicating children when `loading` is set to `false`

- [`1cc185d`](https://github.com/chakra-ui/chakra-ui/commit/1cc185deac96311004a824a6588954b7592c6c0c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Slider**
  - Add `markerLabel` to component anatomy for theming marker labels
  - Export `Slider.MarkerLabel` component for custom marker label rendering
  - Improve focus ring styles for `Slider.Thumb`

## 3.30.0

### Minor Changes

- [#10425](https://github.com/chakra-ui/chakra-ui/pull/10425)
  [`0168a04`](https://github.com/chakra-ui/chakra-ui/commit/0168a04197874d7bd66ebcde25efc7662465571e)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - - **Splitter
  [NEW]**: Introduce new resizable splitter component

  ```tsx
  <Splitter.Root panels={[{ id: "a" }, { id: "b" }]}>
    <Splitter.Panel id="a">Panel A</Splitter.Panel>
    <Splitter.ResizeTrigger id="a:b" />
    <Splitter.Panel id="b">Panel B</Splitter.Panel>
  </Splitter.Root>
  ```

- [`7b9aa97`](https://github.com/chakra-ui/chakra-ui/commit/7b9aa97b41c79d6937b6a3ec2c3e2f23b42c8778)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - ### Added
  - **Carousel**: Added `autoSize` prop for variable width/height slides

  ### Changed
  - **useListCollection**: `initialItems` now accepts `readonly` arrays
  - **Types**: Exported `InteractOutsideEvent`, `FocusOutsideEvent`,
    `PointerDownOutsideEvent` types

  ### Fixed
  - **Carousel**: Fixed dragging after tab switch/scroll and mouse wheel scroll
    with `allowMouseDrag`
  - **Combobox**:
    - Fixed `onHighlightChange` not firing when filtered to empty;
    - Fixed focus stealing in controlled mode
    - Removed problematic `aria-hidden` behavior
  - **File Upload**: Fixed non-interactive children in dropzone not opening file
    picker
  - **Radio Group**: Fixed inconsistent `data-focus-visible`/`data-focus`
    attributes; fixed indicator showing before rect resolved (with Tabs)
  - **Tabs**: Fixed indicator showing before rect resolved (with Radio Group);
    fixed position not updating when inactive tabs resize

- [`503e11a`](https://github.com/chakra-ui/chakra-ui/commit/503e11ad4b2b5aa6d653e21d96b7f76a72c87d92)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - ### Added
  - **Semantic Tokens**: Add new `border` semantic token to all color palettes
    (`gray.300`/`gray.700` for gray, `color.500`/`color.400` for colored
    palettes) to improve outline component appearance

  ### Changed
  - **Button, Badge, Tag, Checkbox**: Update outline variants to use
    `colorPalette.border` instead of `colorPalette.muted` or global `border`
    token for better appearance, especially for non-gray color palettes.

    > **NOTE**: All changes include CSS variable fallbacks to
    > `colorPalette.muted` for backward compatibility.

### Patch Changes

- [`fd15569`](https://github.com/chakra-ui/chakra-ui/commit/fd155693546b96e390e131c85fac192711d52cef)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **HoverCard,
  Tooltip, Popover**: Fix arrow direction in RTL layouts

- [`81ec4e7`](https://github.com/chakra-ui/chakra-ui/commit/81ec4e781f96ef8051607d6e970ccb61baa1c788)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **TagsInput**:
  Fix overflow issue where very long tags would overflow the container instead
  of truncating with ellipsis.
  - **CheckboxGroup**: Fix type issue where `CheckboxGroupProps` could not be
    passed to the `CheckboxGroup` component.

## 3.29.0

### Minor Changes

- [#10391](https://github.com/chakra-ui/chakra-ui/pull/10391)
  [`1580aeb`](https://github.com/chakra-ui/chakra-ui/commit/1580aebf63e7267d86db2fcb91f6303a4c453914)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - feat: add
  carousel component

### Patch Changes

- [`69aabbf`](https://github.com/chakra-ui/chakra-ui/commit/69aabbfd5f32283329b272544670ebadea9b6788)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Combobox:**
  Refactor recipe for smarter padding management to prevent input text from
  overflowing unto triggers
  - **CodeBlock:** Add missing `use client` directive

## 3.28.1

### Patch Changes

- [`fad9a2e`](https://github.com/chakra-ui/chakra-ui/commit/fad9a2ef3197b73633f08c02a0861d37aaa8929c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix CodeBlock right
  padding when scrolling long code lines horizontally

- [`37d166a`](https://github.com/chakra-ui/chakra-ui/commit/37d166a293276a42c54e6918d04e045c2c7b66ef)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Tabs**:
  Refactor to use css variables for styling indicator (`--tabs-indicator-bg` )
  for better customization.
  - **SegmentedControl**: Refactor to use css variables for styling indicator
    (`--segment-indicator-bg` and `--segment-indicator-shadow`) for better
    customization.

- [`7067c95`](https://github.com/chakra-ui/chakra-ui/commit/7067c9584e87c320279e81633097b0c1b5786eb7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix Shadow DOM and
  Web Component selector handling in `globalCss`. The `:host`,
  `:host-context()`, and `::slotted()` pseudo-classes now correctly transform to
  top-level selectors with case-insensitive matching.

- [`c7060de`](https://github.com/chakra-ui/chakra-ui/commit/c7060deba8bf9f7b6cf6c9c015a1003ba3004f85)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve
  styled-system performance with multiple optimizations
  - **Token cloning**: Replace `structuredClone()` with efficient shallow clone
    (75x faster)
  - **Memoization**: Improve cache key generation with efficient hashing and LRU
    cache (1.4x faster baseline, up to 585x faster for cached operations)
  - **Object allocation**: Use singleton empty objects instead of creating new
    ones in hot paths
  - **Array operations**: Optimize responsive value normalization with for loops
    instead of reduce
  - **Performance impact**: Significant improvement in style computation speed
    with the memoization layer providing 100-500x gains for repeated operations

## 3.28.0

### Minor Changes

- [#10374](https://github.com/chakra-ui/chakra-ui/pull/10374)
  [`e62bae7`](https://github.com/chakra-ui/chakra-ui/commit/e62bae7b9af3a32cee5a2ff82dc5b00a9c6a468e)
  Thanks [@Adebesin-Cell](https://github.com/Adebesin-Cell)! - Add new
  `TagsInput` component for entering multiple values as tags with features like
  tag creation, deletion, and keyboard navigation.

  ```tsx
  import { Span, TagsInput } from "@chakra-ui/react"

  export const TagsInputBasic = () => {
    return (
      <TagsInput.Root defaultValue={["React", "Chakra", "TypeScript"]}>
        <TagsInput.Label>Tags</TagsInput.Label>
        <TagsInput.Control>
          <TagsInput.Items />
          <TagsInput.Input placeholder="Add tag..." />
        </TagsInput.Control>
      </TagsInput.Root>
    )
  }
  ```

- [`bf31e2a`](https://github.com/chakra-ui/chakra-ui/commit/bf31e2a9ddb2e72b25c44947d2aeb8c791281426)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Checkbox**
  - Fix issue where setting initial checked state to `indeterminate` doesn't
    work
  - Ensure `api.checkedState` returns the correct checked state
  - **Collapsible**
    - Add support for `collapsedHeight` and `collapsedWidth` props to control
      the dimensions of the collapsible content when in its collapsed state
    - Fix issue where `dir` prop value doesn't get applied correctly
    - Update the recipe styling as needed (when `data-has-collapsed-size` is
      set)
  - **Combobox**: Fix issue where controlled single-select combobox does not
    propagate its initial value to `inputValue`
  - **Dialog, Popover**: In modal mode, allow elements referenced by
    `aria-controls` to be included in the focus trap scope
  - **Listbox**: Fix issue where pressing Enter key when no highlighted item
    still calls `event.preventDefault()`
  - **Number Input**: Fix cursor jumping to end when typing in the middle with
    `formatOptions` like `style: "currency"`
  - **Pagination**: Add `getPageUrl` prop for generating `href` attributes when
    using pagination as links
  - **Pin Input**: Fix issue where keyboard shortcuts `Cmd+Backspace` and
    `Cmd+Delete` would insert "undefined" instead of clearing the field
  - **Scroll Area**
    - Fix horizontal scrollbar positioning on Safari in RTL mode
    - Fix issue where resize tracking was not observing the root element
  - **Select**: Fix accessibility violation where the required state was not set
    correctly on the trigger
  - **Slider**: Fix issue where slider continues dragging when disabled during
    drag operation
  - **Switch**: Fix issue where `data-active` is inconsistently applied when
    `disabled` state changes at runtime
  - **Tabs**: Refactor to use `getBoundingClientRect()` for precise indicator
    positioning

## 3.27.1

### Patch Changes

- [`e1774c8`](https://github.com/chakra-ui/chakra-ui/commit/e1774c8c2e64db4996f936db761dc91786174378)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Expose
  `Collapsible.Indicator` component to provide visual indicator for collapsible
  state

- [`f9d66f4`](https://github.com/chakra-ui/chakra-ui/commit/f9d66f431515bd7184cf02d872391f8d0f08a305)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **CodeBlock**
  - Fix issue in diff mode where the wrong lines were being highlighted
  - Fix `highlight.js` adapter to properly handle diff attributes for
    added/removed lines

- [`f26e863`](https://github.com/chakra-ui/chakra-ui/commit/f26e863add1030514f1c60a33d63362e7a2d9069)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Styled
  System**:
  - Fix issue where bracket syntax for responsive styles didn't work in recipe
    variants

  ```jsx
  // This now works correctly
  const recipe = defineRecipe({
    variants: {
      variant: {
        primary: {
          color: ["red", "green"], // ✅ Now converts to breakpoints
        },
      },
    },
  })
  ```

  - Improve style resolution performance

- [#10325](https://github.com/chakra-ui/chakra-ui/pull/10325)
  [`3e6d1f7`](https://github.com/chakra-ui/chakra-ui/commit/3e6d1f7d52d61eccceeb0da3dee2b941e1718e87)
  Thanks [@wo-o29](https://github.com/wo-o29)! - Fix issue where refs don't
  support cleanup function (React 19 compatibility)

- [#10328](https://github.com/chakra-ui/chakra-ui/pull/10328)
  [`451209e`](https://github.com/chakra-ui/chakra-ui/commit/451209e7564799cbf03b7a08b7839367c124447d)
  Thanks [@megos](https://github.com/megos)! - fix(table): ensure stickyHeader
  works with outline variant

- [`56a4501`](https://github.com/chakra-ui/chakra-ui/commit/56a450188b44fef495750aa249163f0c0811100f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **Timeline:** Add
  `showLastSeparator` variant to control visibility of the last separator

## 3.27.0

### Minor Changes

- [`16fb3cc`](https://github.com/chakra-ui/chakra-ui/commit/16fb3cc3ef658949fc1673cda913fb3b65ce1670)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Enhanced
  composition types with comprehensive CSS property support

  **Text Style Properties:** Added these properties to `theme.textStyles`:
  - Basic properties (`color`, `direction`, `font`, `fontFamily`,
    `fontFeatureSettings`, `fontKerning`, `fontLanguageOverride`,
    `fontOpticalSizing`, `fontPalette`)
  - Typography properties (`hangingPunctuation`, `hyphens`,
    `hyphenateCharacter`, `hyphenateLimitChars`, `lineBreak`, `quotes`,
    `overflowWrap`, `tabSize`)
  - Text alignment (`textAlign`, `textAlignLast`, `textCombineUpright`,
    `textJustify`)
  - Text decoration (`textDecorationSkip`, `textDecorationSkipBox`,
    `textDecorationSkipInk`, `textDecorationSkipInset`,
    `textDecorationThickness`, `textEmphasis`)
  - Text formatting (`textShadow`, `textStroke`, `textStrokeColor`,
    `textStrokeWidth`, `textUnderlineOffset`, `textUnderlinePosition`,
    `textWrap`, `textWrapMode`, `textWrapStyle`)
  - Text layout (`unicodeBidi`, `verticalAlign`, `whiteSpace`, `wordBreak`,
    `wordSpacing`, `writingMode`)

  **Layer Style Properties:** Added these properties to `theme.layerStyles`:
  - Layout properties (`aspectRatio`, `display`, `contain`, `contentVisibility`,
    `isolation`)
  - Visual effects (`clipPath`, `mixBlendMode`, `maskClip`, `maskComposite`,
    `maskImage`, `maskMode`, `maskOrigin`, `maskPosition`, `maskRepeat`,
    `maskSize`)
  - Modern properties (`objectFit`, `objectPosition`, `pointerEvents`, `resize`,
    `visibility`, `willChange`)
  - Border properties (`borderImage`, `borderImageOutset`, `borderImageRepeat`,
    `borderImageSlice`, `borderImageSource`, `borderImageWidth`)
  - Overflow properties (`overflow`, `overflowX`, `overflowY`)

### Patch Changes

- [`c741fe9`](https://github.com/chakra-ui/chakra-ui/commit/c741fe92dde5388d89e7d0ed2d38011752ce249a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **CodeBlock**:
  Fix issue where Line numbers display incorrectly when `meta.wordWrap` is true
  in code blocks
  - **Hover Card**: Change default delay values for hover card to improve
    accessibility.
    - `openDelay`: from `700ms` to `600ms`
  - **Tooltip**: Change default delay values for tooltip to improve
    accessibility.
    [Learn more](https://www.nngroup.com/articles/timing-exposing-content)
    - `openDelay`: from `1000ms` to `400ms`
    - `closeDelay`: from `500ms` to `150ms`
  - **Menu**
    - Fix issue where keyboard activation of menu items with `target="_blank"`
      would open two tabs
    - Fix issue where hovering a partially visible item with pointer causes it
      to scroll into view
  - **Combobox**: Add `alwaysSubmitOnEnter` prop to allow forcing the form to be
    submitted immediately on Enter press.

- [#10312](https://github.com/chakra-ui/chakra-ui/pull/10312)
  [`6189068`](https://github.com/chakra-ui/chakra-ui/commit/618906897170f595321f597c32b6cfa25a6c1dba)
  Thanks [@itushh](https://github.com/itushh)! - - **CodeBlock**: Allow
  horizontal scrolling when code block overflows

## 3.26.0

### Minor Changes

- [`b9eede5`](https://github.com/chakra-ui/chakra-ui/commit/b9eede50a104bee4e74cb54704f121c973652a0b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Listbox
  [New]**: Add new component with support for single/multi-select, grouping,
  virtualization, controlled state, icons, descriptions, and accessibility
  features.

  This component can be used to build command palettes, dropdowns with search,
  and much more.

  ```tsx
  <Listbox.Root collection={frameworks} width="320px">
    <Listbox.Label>Select framework</Listbox.Label>
    <Listbox.Content>
      {frameworks.items.map((framework) => (
        <Listbox.Item item={framework} key={framework.value}>
          <Listbox.ItemText>{framework.label}</Listbox.ItemText>
          <Listbox.ItemIndicator />
        </Listbox.Item>
      ))}
    </Listbox.Content>
  </Listbox.Root>
  ```

  - **Hover Card**: Add support for `disabled` prop
  - **Select, Menu**: Fix issue where disabled items could be reached via
    typeahead
  - **Color Picker**: Fix issue where color picker was not working correctly in
    RTL mode
  - **Number Input**
    - Omit the input `pattern` when `formatOptions` is provided. This prevents
      native pattern validation from conflicting with formatted values (e.g.,
      currency or percent).
    - Handle empty values consistently across all format options.
    - Add `data-scrubbing` attribute to the number input parts.

### Patch Changes

- [`b9eede5`](https://github.com/chakra-ui/chakra-ui/commit/b9eede50a104bee4e74cb54704f121c973652a0b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **CodeBlock**: Add
  configurable theme support and sync loading for Shiki adapter
  - **Theme configuration is now required** - The `theme` property must be
    explicitly provided to `createShikiAdapter`
  - **Removed hard-coded theme fallbacks** - Missing themes now throw
    descriptive errors
  - **Optional sync loading** with `loadSync` method for better performance

  ```typescript
  // Before
  const adapter = createShikiAdapter({
    async load() { /* ... */ },
  })

  // After
  const adapter = createShikiAdapter({
    async load() { /* ... */ },
    theme: {
      light: "github-light",
      dark: "github-dark",
    },
  })
  ```

## 3.25.0

### Minor Changes

- [#10254](https://github.com/chakra-ui/chakra-ui/pull/10254)
  [`3fb9d7c`](https://github.com/chakra-ui/chakra-ui/commit/3fb9d7c045ec948088fe3a669d8839cd5de79f1b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new scroll area
  component

  ```tsx
  <ScrollArea.Root>
    <ScrollArea.Viewport>
      <ScrollArea.Content>{/* Scrolling content */}</ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar>
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
  ```

### Patch Changes

- [`d3a1064`](https://github.com/chakra-ui/chakra-ui/commit/d3a10648adb6fc1c811549a23813b92df05a35e1)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix nested token
  override issue during theme merging

  ```tsx
  const defaultConfig = {
    theme: {
      tokens: {
        colors: {
          black: { value: "#000000" },
        },
      },
    },
  }

  const userConfig = {
    theme: {
      tokens: {
        colors: {
          black: {
            100: { value: "#EE0F0F" },
            200: { value: "#CC0C0C" },
          },
        },
      },
    },
  }

  // Before: This would return undefined
  const system = createSystem(defaultConfig, userConfig)
  system.token("colors.black.100") // undefined

  // After: This will return merged correctly, preserving the default value
  system.token("colors.black.100") // "#EE0F0F"
  system.token("colors.black.200") // "#CC0C0C"
  system.token("colors.black") // "#000000"
  ```

- [#10244](https://github.com/chakra-ui/chakra-ui/pull/10244)
  [`9501179`](https://github.com/chakra-ui/chakra-ui/commit/9501179fc4b1962622672a7f16bd30901d5bf8f9)
  Thanks [@isBatak](https://github.com/isBatak)! - - **System**: Implement
  preset for table `border-spacing` property and improve documentation
  - **Menu**
    - Fix issue where `onCheckedChange` could be called twice on checkbox or
      radio item
    - Add `data-state` attribute for context menu trigger
    - Fix context menu positioning bug where reopening at the same coordinates
      fails to reposition
  - **Radio Group**: Fixed issue where arrow key navigation doesn't apply
    `data-focus-visible` on the newly focused item.
  - **Highlight**: Add `exactMatch` prop that enables whole-word matching using
    regex word boundaries.

## 3.24.2

### Patch Changes

- [`333b063`](https://github.com/chakra-ui/chakra-ui/commit/333b0636230ec83a51e50dd74896117b60b32cda)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  using `asChild` with invalid child elements or `React.lazy` components would
  throw an error.

  > This issue more commonly occurs when composing with Next.js `Link`
  > component.

  ```tsx
  import { Breadcrumb } from "@chakra-ui/react"
  import Link from "next/link"

  export default function Page() {
    return (
      <Breadcrumb.Root>
        {/* 🧨 Throws an error */}
        <Breadcrumb.Link asChild>
          <Link href="#">aaaa</Link>
        </Breadcrumb.Link>
      </Breadcrumb.Root>
    )
  }
  ```

## 3.24.1

### Patch Changes

- [`e81a6ae`](https://github.com/chakra-ui/chakra-ui/commit/e81a6aedfddbf76ee152fd545f9157b5de1988a4)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Provide a way to
  exclude components from prose styling by using `not-prose`

- [`9b7bf1d`](https://github.com/chakra-ui/chakra-ui/commit/9b7bf1dcab47686db6ef42416dc91d613df1d5a0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `_fullscreen` returns the wrong css selector

## 3.24.0

### Minor Changes

- [#10164](https://github.com/chakra-ui/chakra-ui/pull/10164)
  [`79971c0`](https://github.com/chakra-ui/chakra-ui/commit/79971c0d1ccac7921e5e5c65faa93e3fe8456bca)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new codeblock
  component with support for highlight.js and shiki.

  ```tsx
  <CodeBlock.AdapterProvider value={shikiAdapter}>
    <CodeBlock.Root code="console.log('Hello, world!')" language="tsx">
      <CodeBlock.Content>
        <CodeBlock.Code>
          <CodeBlock.CodeText />
        </CodeBlock.Code>
      </CodeBlock.Content>
    </CodeBlock.Root>
  </CodeBlock.AdapterProvider>
  ```

### Patch Changes

- [#10199](https://github.com/chakra-ui/chakra-ui/pull/10199)
  [`5e7831f`](https://github.com/chakra-ui/chakra-ui/commit/5e7831f97c84fd50a084fae82039d7dc8e851b24)
  Thanks [@ponharu](https://github.com/ponharu)! - fix: check if `separator` is
  a valid React element

## 3.23.0

### Minor Changes

- [`86ca96a`](https://github.com/chakra-ui/chakra-ui/commit/86ca96a0ee8720c9475c0a05019ae8e6e3002831)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**: Add
  `unstyled` prop support to compound component children to opt-out of recipe
  styles per component.

  ```tsx
  <Accordion.Root defaultValue={["a"]}>
    <Accordion.Item value="a">
      {/* Opt-out of recipe styles */}
      <Accordion.ItemTrigger unstyled bg="red.500" />
      <Accordion.ItemContent>
        <Accordion.ItemBody />
      </Accordion.ItemContent>
    </Accordion.Item>
  </Accordion.Root>
  ```

  - **Group**: Add support changing group gap globally via `--group-gap` CSS
    variable

### Patch Changes

- [`dd3af62`](https://github.com/chakra-ui/chakra-ui/commit/dd3af62c4e646f8beae791364928f8e2723966b7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Tree View**
  - Fixed issue where tree view doesn't scroll into view when content overflows
  - Fix issue where the `filter` method completely deletes the children key from
    the node when there are no matching children
  - **File Upload**
    - Add support for programmatically controlling the accepted files via
      `acceptedFiles` and `defaultAcceptedFiles`
    - Export `FileError`, `FileMimeType`, and `FileRejection` types and fix
      validation issues

- [`dc02076`](https://github.com/chakra-ui/chakra-ui/commit/dc02076d91c1ea837c15a8831f70cad9e40f4eb2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix HTML semantic
  structure for `Breadcrumb.Ellipsis` component by changing the underlying
  element from `<span>` to `<li>`.

  ```tsx
  // Before: <span> inside <ol> (invalid HTML)
  <Breadcrumb.List>
    <Breadcrumb.Ellipsis /> {/* rendered as <span> */}
  </Breadcrumb.List>

  // After: <li> inside <ol> (valid HTML)
  <Breadcrumb.List>
    <Breadcrumb.Ellipsis /> {/* now renders as <li> */}
  </Breadcrumb.List>
  ```

- [`4da48e3`](https://github.com/chakra-ui/chakra-ui/commit/4da48e327a8213b8ef8822ccdc6accd51f36779d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Tabs**: Export
  missing types
  - **Hooks**: Export entrypoint for better tree-shaking
    `@chakra-ui/react/hooks`
  - **Theme**: Expose smaller bits of the theme in the entrypoint for better
    tree-shaking `@chakra-ui/react/theme`. We now expose `recipes`,
    `slotRecipes`, `breakpoints`, `keyframes`, `textStyles`, `layerStyles`,
    `animationStyles`, `globalCss`, `cssVarsPrefix`, `cssVarsRoot`,
    `semanticTokens`, `tokens` as dedicated modules.
  - **Dialog**: Use `dvh` and `dvw` units instead of `vh` and `vw` to
    dynamically adjust to viewport size changes.
  - **Native Select**: Ensure height is consistent with input and select across
    sizes.

## 3.22.0

### Minor Changes

- [#10111](https://github.com/chakra-ui/chakra-ui/pull/10111)
  [`32967aa`](https://github.com/chakra-ui/chakra-ui/commit/32967aa8499cd05966c8d3274adf01bc96411516)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new TreeView
  component that is used to represent hierarchical data in a tree structure.

### Patch Changes

- [#10126](https://github.com/chakra-ui/chakra-ui/pull/10126)
  [`ca40993`](https://github.com/chakra-ui/chakra-ui/commit/ca40993f78cd4de092a38c2e00158b8d686a0f27)
  Thanks [@isBatak](https://github.com/isBatak)! - - **Clipboard**: Fix issue
  where `clipboardAnatomy` was not exported from `@chakra-ui/react/anatomy`
  - **Combobox**
    - Expose `reason` to `onOpenChange` and `onInputValueChange` callbacks
    - Expose `api.clearHighlightedValue` function to clear highlighted value
  - **Toast**: Fix issue where toast `title` or `description` could not accept
    React element
  - **Progress**: Improve `valueAsString` formatting
  - **Select**
    - Select highlighted item only if it exists in the collection
    - Expose `api.clearHighlightedValue` function to clear highlighted value
  - **ClientOnly**: Support `children` as a function

## 3.21.1

### Patch Changes

- [`8ddeb0b`](https://github.com/chakra-ui/chakra-ui/commit/8ddeb0b0f2d24c17d5cbad563553fff5e8a826d0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Popover**:
  Fixed issue where `onOpenChange` could be called twice when controlled
  - **Combobox**
    - Fixed issue where `onInputValueChange` could be called twice when
      selecting an item
    - Fixed issue where combobox with `allowCustomValue: true` used within in a
      form requires two enter keypress to submit
  - **Progress**
    - Fix issue where setting orientation to `vertical` don't work
    - Fix issue where setting `defaultValue` to `null` doesn't show
      indeterminate state
  - **Toast**: Fix issue where app crashes when `toaster.promise` is called
    without loading option. The `loading` option is now required. A warning will
    be logged if it is not provided
  - **Combobox, Select, Listbox**: Fix issue where rehydrating `defaultValue` or
    `value` after fetching items doesn't update the `valueAsString`

- [#10119](https://github.com/chakra-ui/chakra-ui/pull/10119)
  [`6cf8cc6`](https://github.com/chakra-ui/chakra-ui/commit/6cf8cc6c066c95d894ad2104c979fb95f74da2e7)
  Thanks [@isBatak](https://github.com/isBatak)! - - improve `Drawer` recipe to
  better support conditional variants.
  - add `Drawer` conditional variants example to the docs and storybook.

- [#10101](https://github.com/chakra-ui/chakra-ui/pull/10101)
  [`2b4fa6d`](https://github.com/chakra-ui/chakra-ui/commit/2b4fa6d1847ae8ae26535a81a90842fd4369b97f)
  Thanks [@isBatak](https://github.com/isBatak)! - - **Select**: Export missing
  SelectRootComponent type export

- [`d7914ad`](https://github.com/chakra-ui/chakra-ui/commit/d7914ad43a382f30ea221e5fcbb151c658bee440)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix inconsistent
  handling of `null` and `undefined` for skipping breakpoints using array syntax

## 3.21.0

### Minor Changes

- [`3df43ba`](https://github.com/chakra-ui/chakra-ui/commit/3df43bab4e98af6cabc4f7e199e38c4b8ec11bbe)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support new
  entrypoint for `/theme` which allows for incremental loading of component
  recipes to avoid bloating the theme with unused components.

  > This is mostly for bundle size optimization.

  For example, if you want just the `button` recipe to be included in your
  bundle, you can cherry-pick the recipe you need like this:

  ```tsx
  import { createSystem, defaultBaseConfig } from "@chakra-ui/react"
  import { buttonRecipe } from "@chakra-ui/react/theme"

  export const system = createSystem(defaultBaseConfig, {
    theme: {
      recipes: {
        button: buttonRecipe,
      },
    },
  })
  ```

### Patch Changes

- [`010f256`](https://github.com/chakra-ui/chakra-ui/commit/010f256d74de2e48283d1f714c6094a4045bcbdd)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **File Upload**:
  Prevented `undefined` in `acceptedFiles` when no files accepted
  - **Select**: Fixed issue where highlighted item could be cleared when
    navigating up/down the list with keyboard
  - **Tabs**: Fixed issue where tabs with links should not trigger tab change
    upon cmd/middle click
  - **Menu**: Fixed issue where `Menu.ItemText` could not be used with
    `Menu.Item`

## 3.20.0

### Minor Changes

- [`65020dd`](https://github.com/chakra-ui/chakra-ui/commit/65020dd159a8cfa0eebafd60afb98e971a7ee377)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**: Allow
  `undefined` for optional properties in CSS and recipe types
  - **Color Picker**: Fixed issue where value change end event is invoked when
    committing via an input.
  - **Toast**: Fixed issue where calling `toast.remove()` without an id shows a
    TypeScript error.
  - **Field**: Fixed issue where helper text and error text could not be
    detected in shadow DOM environments.
  - **Slider**
    - Fixed issue where `minStepsBetweenThumbs` isn't computed correctly when
      interacting with pointer or keyboard.
    - Fixed issue where `Shift` + `ArrowRight` set value to `0` instead of `max`
      when step is too large (e.g. `20`).
    - Fixed issue where `onValueChangeEnd` doesn't return the latest value when
      dragging very fast.
    - Fixed issue where slider could throw a error when rendered in an popover
      or dialog.

  - **File Upload**: Added support for transforming uploaded files via
    `transformFiles` context property.
  - **Combobox**: Fixed issue where `onInputValueChange` doesn't get called when
    `autoFocus` is set to `true`
  - **Pin Input**: Fixed issue where input padding could cause clipping of the
    text when `fontSize` is increased.

### Patch Changes

- [#10081](https://github.com/chakra-ui/chakra-ui/pull/10081)
  [`c2f650b`](https://github.com/chakra-ui/chakra-ui/commit/c2f650bd0c3e4a137fa3622a94aace398e69f483)
  Thanks [@isBatak](https://github.com/isBatak)! - - export
  `CheckboxRootProviderProps` type

- [#10075](https://github.com/chakra-ui/chakra-ui/pull/10075)
  [`63c267f`](https://github.com/chakra-ui/chakra-ui/commit/63c267fe2ef8aa0db707b5932dddbf4db2d54e40)
  Thanks [@isBatak](https://github.com/isBatak)! - - export `Quote` typography
  component and its types

## 3.19.2

### Patch Changes

- [#10059](https://github.com/chakra-ui/chakra-ui/pull/10059)
  [`a289c3c`](https://github.com/chakra-ui/chakra-ui/commit/a289c3c928bc83f2550e374af17068afaed69858)
  Thanks [@isBatak](https://github.com/isBatak)! - - **System**: add explicit
  `undefined` to generated types to support TS `exactOptionalPropertyTypes`

- [#10064](https://github.com/chakra-ui/chakra-ui/pull/10064)
  [`10d0a8e`](https://github.com/chakra-ui/chakra-ui/commit/10d0a8ed2be50c52786f7c9ba4d0edbbbc87c0e0)
  Thanks [@mhsattarian](https://github.com/mhsattarian)! - - **Drawer**: Fix
  drawer close animation in RTL
  - **Button**
    - Fix layout issue when in loading state with icons by using
      `display: contents` and `visibility: hidden`
    - Add `data-loading` attribute when `loading` is `true` so allow styling
      loading state with `_loading` pseudo prop

## 3.19.1

### Patch Changes

- [`aa9c2b0`](https://github.com/chakra-ui/chakra-ui/commit/aa9c2b02e455697221b691aca54a82dcf5604fb8)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**: Fix
  issue where some svg element props tend to be treated as style props
  - **Checkbox**: Use consistent cursor for checkbox and radio group

## 3.19.0

### Minor Changes

- [#9464](https://github.com/chakra-ui/chakra-ui/pull/9464)
  [`d860d48`](https://github.com/chakra-ui/chakra-ui/commit/d860d48cf7d547bfe3970e10ec49b9c7aa5d98b8)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **[New]
  Combobox** Add combobox component for autocomplete text entry.
  - **Progress Circle**: Make progress circle transition smoother.

## 3.18.0

### Minor Changes

- [`e91ec7e`](https://github.com/chakra-ui/chakra-ui/commit/e91ec7e9a393a791743636e934d28bc75a0e6dc8)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **DownloadTrigger
  [New]** Add `DownloadTrigger` component to help download file contents.
  - **System**
    - Fix issue where passing `d` prop to `chakra.path` adds it to styles not as
      a direct attribute.
    - Fix issue where responsive semantic tokens did not get applied.

  - **Select**: Fix issue where indicator group doesn't align correctly in RTL
    layouts.

## 3.17.0

### Minor Changes

- [#9977](https://github.com/chakra-ui/chakra-ui/pull/9977)
  [`ad8cc44`](https://github.com/chakra-ui/chakra-ui/commit/ad8cc44d957821deeaee0885bfd1767f7c53b7d1)
  Thanks [@seongminn](https://github.com/seongminn)! - - **Breadcrumb**: Prevent
  screen reader from reading the separator
  - **Toast**: Added toast queuing when the max limit is reached:
    - New toasts were queued instead of dropped
    - Queued toasts were shown when space became available
    - Queue cleared when all toasts were removed

  - **SegmentGroup**: Fix issue where `disabled` prop was not being applied to
    `SegmentGroup.Items`
  - **RatingGroup**: Fix issue where half-filled icons were not being displayed
    correctly in RTL
  - **Collapsible**: Fixed issue in React.js <= v18.x where collapse animation
    might not work as expected

## 3.16.1

### Patch Changes

- [`46075ba`](https://github.com/chakra-ui/chakra-ui/commit/46075ba8cb69730378c7aeb1b710d36df0e01355)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Dialog,
  Drawer**: Use correct z-index for dialog and drawer backdrop
  - **SegmentGroup**: Fix issue where `orientation` prop to `SegmentGroup.Root`
    doesn't work as expected

## 3.16.0

### Minor Changes

- [`529244d`](https://github.com/chakra-ui/chakra-ui/commit/529244d008db7049d5b7d12590c41eba8df212d9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Global CSS**:
  Improve text selection contrast
  - **System**
    - Fix issue where `borderEnd` shorthand was not working despite
      `borderStart` being present
    - Fix issue where `system.cva` return type was incorrect
    - Soften the focus ring for all color palettes

  - **Dialog, Drawer**: Fix issue where `z-index` was not being applied
    correctly
  - **[Beta] createOverlay**: Add `createOverlay` utility for programmatically
    controlling overlay components (Dialog, Drawer, etc.)

## 3.15.1

### Patch Changes

- [`e3d7db7`](https://github.com/chakra-ui/chakra-ui/commit/e3d7db72dbe53c159a8813fca05f5472aa21d10f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix issue where
  backdrop could overlap positioner when reopened quickly
  - Ensure types are consistent with React 19

## 3.15.0

### Minor Changes

- [`2f4ea3b`](https://github.com/chakra-ui/chakra-ui/commit/2f4ea3b31792b6df212798c5f00e174276acc274)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - -
  **useMediaQuery**: Fix type signature to allow skipping the second argument
  - **RadioCard**: Fix accessibility issue due to html structure
  - **Slider**
    - Add support for `origin: end` to align the thumb to the end of the track.
    - Expose `thumbSize` as CSS variables in the root element. Can be useful for
      styling the slider.

  - **Menu**
    - Added `onSelect` event to the `Menu.Item` component.
    - Ensure menu items have unique IDs to improve accessibility and HTML
      validation.

## 3.14.2

### Patch Changes

- [`87a072b`](https://github.com/chakra-ui/chakra-ui/commit/87a072b7c0c699154651a9f415d578a8c972b21d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix potential
  import error from `@zag-js/utils` in `@ark-ui/react`

## 3.14.1

### Patch Changes

- [`0eb769e`](https://github.com/chakra-ui/chakra-ui/commit/0eb769ef66e3766aa3f78983054766d4371d2008)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System**: Fix
  issue where output of `<system>.css(...)` from Chakra UI can't be assigned to
  `Interpolation<Theme>` from `@emotion/react`.
  - **General**: Bump `@ark-ui/react` to latest version.

## 3.14.0

### Minor Changes

- [`354eaa6`](https://github.com/chakra-ui/chakra-ui/commit/354eaa6a68dd49c3e983f12afb0350c3fc615c6b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve render
  performance by upgrading to the latest Ark UI v5.

  This brings a **1.5x–4x** performance improvements across components. Learn
  more from the
  [Ark UI v5 changelog](https://ark-ui.com/docs/overview/changelog#500---2025-03-06).

## 3.13.0

### Minor Changes

- [#9797](https://github.com/chakra-ui/chakra-ui/pull/9797)
  [`eba44a3`](https://github.com/chakra-ui/chakra-ui/commit/eba44a33fd51af10cb85eb9a8778325affbee4bd)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **ColorPicker**
  - Add support for `ColorPicker.ChannelText` component
  - Add `ColorPicker.EyeDropper` component that wraps `IconButton`
  - Add `ColorPicker.Slider` and `ColorPicker.Input` shortcut components to
    reduce LOC.
  - **InputGroup**
    - Export directly from the `@chakra-ui/react` package

  - **Pagination**
    - Add `Pagination.Items` shortcut component to render the number of pages
      based on the `count` and `pageSize` props.
    - Add `Pagination.PageText` component to render the current page and total
      pages.

## 3.12.0

### Minor Changes

- [`7abe7e3`](https://github.com/chakra-ui/chakra-ui/commit/7abe7e3ccc589c7088f32d5e8f76d471747bd4eb)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **FileUpload:**
  - Add `FileUpload.FileText` to render the list of uploaded file names.
  - Add `FileUpload.Items` shorcut component to render the list of uploaded
    files.
  - Add `FileUpload.List` shortcut component that combines `FileUpload.Items`
    and `FileUpload.ItemGroup`.

## 3.11.0

### Minor Changes

- [`8789401`](https://github.com/chakra-ui/chakra-ui/commit/87894014191052a24a8cb3716ed068be9a744fbc)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Accordion**
  - Fix issue where `Accordion.ItemTrigger` doesn't apply `textAlign: start`
  - **SegmentGroup**
    - Add new `SegmentGroup.Items` shortcut component to render multiple
      `SegmentGroup.Item` components based on the `items` prop

## 3.10.0

### Minor Changes

- [`11bdf77`](https://github.com/chakra-ui/chakra-ui/commit/11bdf77f897ecf36da0ee45f0f52b9edb974da5e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Menu**
  - Set the default children of `Menu.Arrow` to `Menu.ArrowTip`
  - **HoverCard**
    - Set the default children of `HoverCard.Arrow` to `HoverCard.ArrowTip`

  - **Dialog, Drawer**
    - Update recipe to include absolute positioning styles for close trigger,
      instead of relying on snippet styles.

## 3.9.0

### Minor Changes

- [`52a97d0`](https://github.com/chakra-ui/chakra-ui/commit/52a97d0f0baaa06f257b2af2d17d909993cbb30d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Skeleton**
  Bring back `SkeletonCircle` and `SkeletonText` components.
  - **Switch**
    - Transition background color when checked
    - Set the default `children` for `Switch.Control` to `Switch.Thumb` to
      reduce LOC for common use cases.

  - **Checkbox**
    - Set the default `children` for `Checkbox.Control` to `Checkbox.Indicator`
      to reduce LOC for common use cases.

  - **NumberInput**
    - Set the default `children` for `NumberInput.Control` to
      `NumberInput.IncrementTrigger` and `NumberInput.DecrementTrigger` to
      reduce LOC for common use cases.

  - **QrCode**
    - Set the `QrCode.Frame` component to `QrCode.Pattern` to reduce LOC for
      common use cases.

  - **RatingGroup**
    - Set the default `children` for `RatingGroup.Control` to the array of
      `RatingGroup.Item` components to reduce LOC for common use cases.

  - **Slider**
    - Add `Slider.Marks` component to render marks on the slider track. This is
      a closed composition of `Slider.MarkerGroup` and `Slider.Marker` to reduce
      LOC for common use cases.
    - Add `Slider.Thumbs` component to render thumbs on the slider track. This
      is a closed composition of `Slider.Thumb` to reduce LOC for common use
      cases.

  - **PinInput**
    - Add support for `attached` variant prop to render a pin input with
      attached inputs. This removes the need for the `Group` component to wrap
      the inputs.

## 3.8.2

### Patch Changes

- [`91945b7`](https://github.com/chakra-ui/chakra-ui/commit/91945b78792962913fb862ca60cfc1599b655ccf)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `mt` alias to `marginBlockStart` instead of `marginTop`

- [#9712](https://github.com/chakra-ui/chakra-ui/pull/9712)
  [`f733a87`](https://github.com/chakra-ui/chakra-ui/commit/f733a87477d371a7dc66c69b321f079c0bbe75bd)
  Thanks [@CerealeZ](https://github.com/CerealeZ)! - AspectRatio: Fix issue
  where `css` prop was not respected

## 3.8.1

### Patch Changes

- [`cdb9459`](https://github.com/chakra-ui/chakra-ui/commit/cdb9459a764800391e15864108fbd8fa94a7164c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix performance
  regression from `v3.5.x` by reverting memoization logic
  - Add `useMemo` to provider components and styling hooks to avoid unnecessary
    recomputations

## 3.8.0

### Minor Changes

- [`fa5e966`](https://github.com/chakra-ui/chakra-ui/commit/fa5e966f389e75f4bb795b31e6f6b5dd8df017ba)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add new hooks
  `useElementRect`, `useForceUpdate`, `useLiveRef`,`usePrevious` and
  `useSafeLayoutEffect`
  - Add new `FocusTrap` component for trapping focus within a container

### Patch Changes

- [#9616](https://github.com/chakra-ui/chakra-ui/pull/9616)
  [`54a73a7`](https://github.com/chakra-ui/chakra-ui/commit/54a73a79c6121d3b367ffcff1860347d97ab0fd9)
  Thanks [@mhsattarian](https://github.com/mhsattarian)! - - **Breadcrumb**: Fix
  issue where breadcrumb arrow don't flip in RTL
  - **Snippets / Color Mode**: Add `LightMode` and `DarkMode` components to
    force light and dark color mode in a subtree
  - **Docs / Testing**: Add testing guideline for Vitest
  - **Group**: Fix issue where `Group` component doesn't skip invalid children

## 3.7.0

### Minor Changes

- [`cb0ffc9`](https://github.com/chakra-ui/chakra-ui/commit/cb0ffc99b47da92482294bf0cef9743d1eb4c188)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Avatar:** Add
  support for passing `name` to the `AvatarFallback` to render the initials. If
  no `name` or `children` is passed, it'll render either the initials or a
  fallback icon.
  - **Hooks**: Add `useConst` and `useUpdateEffect` hooks from v2.
  - **Wrap:** Bring back the `Wrap` component from v2.

## 3.6.0

### Minor Changes

- [`04a1a07`](https://github.com/chakra-ui/chakra-ui/commit/04a1a07f1eb8924648b7d1a0de005777330cf5f3)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Styled
  System:**
  - Boost performance of style resolution by removing `JSON.stringify` in `memo`
    function and avoid memoizing non-primitive arguments.
  - Connect `assets` token to `backgroundImage` and `listStyleImage` css
    properties.
  - **Menu, Tooltip:** Set `lazyMount` and `unmountOnExit` to `true` in the
    `Root` component to improve initial rendering performance.
  - **AbsoluteCenter:** Fix issue where axis doesn't work in RTL mode.
  - **Snippets / QRCode:** Remove snippet in favor of compound component
    pattern.
  - **List:** Fix issue where list items don't wrap correctly.
  - **Stat:** Bring back `StatGroup` component from v2.
  - **Close Button:** Add `CloseButton` component.

## 3.5.1

### Patch Changes

- [`34d46e3`](https://github.com/chakra-ui/chakra-ui/commit/34d46e38eb16bb5adda70f5445d9e406b4da415b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Button:** Fix
  issue where button is not disabled when loading props is passed
  - **ColorPicker, HoverCard, Tooltip:** Fixed intermittent placement shifts
    caused by updates to the `data-placement` attribute
  - **Snippets / Alert:** Deprecate the `Alert` snippet in favor of using the
    `Alert` component directly from `@chakra-ui/react`.

## 3.5.0

### Minor Changes

- [`30a12d0`](https://github.com/chakra-ui/chakra-ui/commit/30a12d01af9672ebf36ea872f3d9bdfcc2b212d2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Native Select**
  - Fix issue where `disabled` and `invalid` props were not being passed to the
    `NativeSelectField` component.
  - Persist error focus ring when `invalid` prop is set.
  - Fix issue where native select isn't readable in dark mode for Windows/Linux
    devices.
  - **[New] Loader:** Add new `Loader` and `LoaderOverlay` components.
  - **[New] Button Group:** Add new `ButtonGroup` component similar to v2 for
    grouping similar buttons.
  - **Button:** Add `loading` and `loadingText` props to the `Button` component.
  - **Snippets / Menu:** Refactor checkbox item to fix rendering
  - **Snippets / Button:** Removed the button snippet in favor of built-in
    component.

## 3.4.0

### Minor Changes

- [`375e05f`](https://github.com/chakra-ui/chakra-ui/commit/375e05ff087ec79c0d900a5bc01da8ffddc59dbc)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **[New]
  Presence:** Add component to animate an element using css animation, and
  control the mount/unmount behavior

### Patch Changes

- [`882c7f6`](https://github.com/chakra-ui/chakra-ui/commit/882c7f67b3c6de9c15acd97703dc810599fb8562)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Separator**:
  Fix issue where `aria-orientation` was missing in the DOM and `orientation`
  was added instead.
  - **FileUpload**
    - Resolved an issue where form-related components reset despite the reset
      event being cancelled.
    - Fixed a brief warning display when a new image file is added to the
      preview.
    - Enhanced click detection for the dropzone and added support for the
      `disableClick` prop.

- [`4c885df`](https://github.com/chakra-ui/chakra-ui/commit/4c885dfd0be37d00a49201d4930aa76397eeaa61)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Button, Icon**
  Fix issue where button and icon doesn't export props providers

- [`b39ea43`](https://github.com/chakra-ui/chakra-ui/commit/b39ea43b1d44305cded9fed1766a2b8ba9969d64)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **System**: Fix
  issue where render times feels slower compared to v2 due to the global style
  computation in the provider component. Now, it is much faster.
  [See Discussion](https://github.com/chakra-ui/chakra-ui/discussions/9488#discussioncomment-11868684)

## 3.3.3

### Patch Changes

- [`9c55f21`](https://github.com/chakra-ui/chakra-ui/commit/9c55f2138fdb7cfe7422223f11dc4153421c654b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  icon sizes doesn't work anymore

## 3.3.2

### Patch Changes

- [`855bb29`](https://github.com/chakra-ui/chakra-ui/commit/855bb290d3e89533e43833abfa21a6863d367953)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Icon:**
  Refactor icon recipe `size=inherit` to allow for composition with button
  - **Snippet / Tooltip:** Set `portalled` to `true` by default

- [#9470](https://github.com/chakra-ui/chakra-ui/pull/9470)
  [`4bd9f8d`](https://github.com/chakra-ui/chakra-ui/commit/4bd9f8d6db8a7f2174ce184e4a921f6b0a6b86f6)
  Thanks [@lcswillems](https://github.com/lcswillems)! - - **Menu, Select:** Use
  the same semantic token for select `_highlighted` state
  - **Toast:** Fix issue where toast close trigger was not visible

- [`e4fe984`](https://github.com/chakra-ui/chakra-ui/commit/e4fe984a14d2538a7913db85eb486491b5d8a9c9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  using `<Icon as={...} />` throws an error, forcing users to use the `asChild`
  approach

- [`e506044`](https://github.com/chakra-ui/chakra-ui/commit/e506044a175a241b43c1b23b612e322b42de15a9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  factory shows a warning React 19 due to accessing `child.ref`

## 3.3.1

### Patch Changes

- [`0fc040a`](https://github.com/chakra-ui/chakra-ui/commit/0fc040adedce9239bb00d7001e0cffc861ff4ea0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **HoverCard,
  Tooltip**: Resolved an issue where the controlled open state could become
  inconsistent during the `opening` or `closing` phases.

- [`1439548`](https://github.com/chakra-ui/chakra-ui/commit/1439548c7f72b02133e3dba7211879c12b698303)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `useRecipe` and `useSlotRecipe` returns `never` when key does not match
  built-in recipe.

## 3.3.0

### Minor Changes

- [#9437](https://github.com/chakra-ui/chakra-ui/pull/9437)
  [`791bcec`](https://github.com/chakra-ui/chakra-ui/commit/791bcec921913cedfe2316b21ed3edfd5d86d07b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - ### Added
  - **Clipboard**: Introduced `Clipboard.ValueText` to display clipboard
    content.
  - **FileUpload**:
    - Added `preventDropOnDocument` to block file drops on the document when the
      file upload component is active.
    - Added `setClipboardFiles` to the API for setting files from clipboard
      data.
  - **Progress**: Added support for`onValueChange` and `defaultValue`.
  - **Tabs, Menu, Combobox**: Added `navigate` property for custom router
    navigation when selections render as links.
  - **QrCode**:
    - Added support for `onValueChange` and `defaultValue`.
    - Added `QrCode.DownloadTrigger` to enable QR code image downloads.

  ### Fixed
  - **Collapsible**: Fixed a bug where the opening animation replayed when an
    open collapsible was re-rendered.
  - **Dialog, Popover**: Resolved an issue causing dialogs or popovers to close
    if the focused element was removed from the DOM.
  - **FileUpload**: Fixed a bug causing the hidden input to desync from accepted
    files.
  - **Menu, Popover**: Fixed inconsistent interaction detection outside the
    component when the trigger was inside a scrollable container.
  - **Pagination**: Corrected an issue where the page range returned an
    incorrect `end` value when `pageSize` exceeded `count`.
  - **QRCode**: Fixed `getDataUrl` to generate a properly sized QR code.

- [#9437](https://github.com/chakra-ui/chakra-ui/pull/9437)
  [`791bcec`](https://github.com/chakra-ui/chakra-ui/commit/791bcec921913cedfe2316b21ed3edfd5d86d07b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new QRCode
  component for converting text and links to QR codes.

  ```tsx
  import { QrCode } from "@chakra-ui/react"

  export const QrCodeWithoutSnippet = () => {
    return (
      <QrCode.Root value="..." size="md">
        <QrCode.Frame>
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCode.Root>
    )
  }
  ```

### Patch Changes

- [`d3f1c19`](https://github.com/chakra-ui/chakra-ui/commit/d3f1c1918d3bb0bb98260f2a3623776f0f392f99)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `htmlWidth` and `htmlHeight` doesn't work in `Image` or `chakra.image`
  elements.

- [`f32cb4a`](https://github.com/chakra-ui/chakra-ui/commit/f32cb4a7e2240bfd9879b3b4b093d76020f766ef)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve typesafety
  for layer styles to support common shorthands like `bg`, `bgColor`, `bgImage`

- [`b11587b`](https://github.com/chakra-ui/chakra-ui/commit/b11587b8b93fd55d30aeac17a7c2413ddc72395d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix compound
  variant matching not working with `colorPalette` prop

## 3.2.5

### Patch Changes

- [`d195ced`](https://github.com/chakra-ui/chakra-ui/commit/d195ced85f53d4d2e0ef39aff3912aee8c94fa62)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Snippets /
  Pagination**: Fix issue where pagination page text renders incorrectly when
  the `pageSize` is greater than the `count` value with `format=long`
  - **Snippets / InputGroup**: Improve typings for `children` prop to prevent TS
    errors

- [`609855d`](https://github.com/chakra-ui/chakra-ui/commit/609855df6ae6f3f19b74b65c8d87dd73769be4d4)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve type-safety
  in `useRecipe` and `useSlotRecipe` hooks

- [`636c61f`](https://github.com/chakra-ui/chakra-ui/commit/636c61f80ae575c4f37d2d03d3577cc386ea1b0a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - **useMediaQuery**:
  Fix issue where partial media queries like `aspect-ratio < 1` doesn't return
  the correct result.

  > **Good to know**: Partial media queries like `aspect-ratio < 1` resolves to
  > `aspect-ratio < 1 / 1` in the browser.

- [`b1c3f74`](https://github.com/chakra-ui/chakra-ui/commit/b1c3f7467048be9d3ef20062819b0fbfefb1733b)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  composing `Input` component throws `asChild` React HTML prop warning.

- [`e7fddd5`](https://github.com/chakra-ui/chakra-ui/commit/e7fddd502150f3781b6569c7042608de82f30e1e)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `mergeConfigs` does not override functions

- [`55258da`](https://github.com/chakra-ui/chakra-ui/commit/55258daf9c4eec8c3bd8b88b2cf6e7bdbb1905a9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **FileUpload**:
  Resolved an issue where the `accept` attribute wasn’t applied to the hidden
  input.
  - **NumberInput**: Fixed issue where the input event wasn’t triggered on the
    first click of the increment/decrement controls.

## 3.2.4

### Patch Changes

- [`df0ac52`](https://github.com/chakra-ui/chakra-ui/commit/df0ac52ca14fc9bb6170bb14c5fcd2183ec7084f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  component hook props (like `UseCheckboxProps`, `UseCheckboxGroupProps`, etc.)
  are not exported.

- [`be8f80a`](https://github.com/chakra-ui/chakra-ui/commit/be8f80ad9e1a2c987ebb477944377ed72138e33c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `chakra.x` factory component props throws TS error in React 19

## 3.2.3

### Patch Changes

- [`d821ab5`](https://github.com/chakra-ui/chakra-ui/commit/d821ab58b893f725ae7cbcf5122edb7ea1e11756)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  responsive semantic tokens doesn't work as expected.

## 3.2.2

### Patch Changes

- [`7234d75`](https://github.com/chakra-ui/chakra-ui/commit/7234d756315ed4ccce127229e0687eef060266c4)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Slider**
  - Add `DraggingIndicator` component to show an element only while dragging
  - Fix issue where slider marks were not styled correctly in vertical
    orientation
  - **Menu**: Update recipe to use `--available-height` css variable to keep the
    menu's height within the available space
  - **System**: Fixed issue where exporting `withRootProvider` would result in
    type error
  - **Snippets / Slider**
    - Move `MarkerGroup` into the `Control` component
    - Remove hardcoded margin values in favor of recipes and
      `data-has-mark-label` attribute

## 3.2.1

### Patch Changes

- [#9240](https://github.com/chakra-ui/chakra-ui/pull/9240)
  [`561ccc0`](https://github.com/chakra-ui/chakra-ui/commit/561ccc015561203f53cc12d7c5e6606283bb41ab)
  Thanks [@Pagebakers](https://github.com/Pagebakers)! - - **System**: Fix issue
  where exporting `withProvider` and `withContext` would result in type error
  - **Timeline**: Fix issue where `TimelineTitle` was missing from the export
  - **Tabs**: Fix issue where `useTabs` and `useTabsContext` were not exported
  - **Snippets / ColorPicker**: Fix flex direction of `ColorPickerChannelInputs`
    and `ColorPickerChannelSliders`

## 3.2.0

### Minor Changes

- [#9130](https://github.com/chakra-ui/chakra-ui/pull/9130)
  [`e5880fb`](https://github.com/chakra-ui/chakra-ui/commit/e5880fb7eafe9044604ffb893589792b35961eaf)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - [Preview] Add new
  `ColorPicker` component to allow users pick a color in hsl, rgb, hsb formats.
  - Add new `ColorSwatch` component to preview a color.
  - Fix issue where `mergeConfigs` mutates the underlying configs passed to it.

## 3.1.2

### Patch Changes

- [`65952d7`](https://github.com/chakra-ui/chakra-ui/commit/65952d7a796ae491ea6a0d57661a25a404a11452)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **General:** Fix
  issue where value change types were not re-exported from Ark UI
  - **Layer Style:** Fix issue where `fill.surface` layer style doesn't render
    the correct styles
  - **Pagination:** Fix issue where `PaginationPageText` did not render the
    correct page range

## 3.1.1

### Patch Changes

- [#9128](https://github.com/chakra-ui/chakra-ui/pull/9128)
  [`0715e2c`](https://github.com/chakra-ui/chakra-ui/commit/0715e2cd51a20db4d66f1e5290a8c1d74cb59858)
  Thanks [@coverlv](https://github.com/coverlv)! - Fix issue where
  `useBreakpointValue` throws error if `ssr` is false

- [#9103](https://github.com/chakra-ui/chakra-ui/pull/9103)
  [`1254769`](https://github.com/chakra-ui/chakra-ui/commit/12547692bdfe2ebe7be9c16ea381a5c42f553e1c)
  Thanks [@Newbie012](https://github.com/Newbie012)! - - **Checkbox**: Fix issue
  where checkmark doesn't show on Safari
  - **Alert**: Fix issue where indicator icon is not visible on Safari
  - **ClientOnly**: Fix issue where returned the incorrect type leading to TS
    error like `ClientOnly cannot be used as a JSX component.`
  - **Fieldset**: Fix issue where anatomy is not exported
  - **Timeline**: Refactor variants such that it responds to `colorPalette`

## 3.1.0

### Minor Changes

- [`9a27c2c`](https://github.com/chakra-ui/chakra-ui/commit/9a27c2c6fd6289cf31a9ad9cd3ba51f3091a6363)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **System:** Fix
  issue where using `as` prop with logic based components doesn't work as
  expected.
  - **DataList:** Add support for `bold` variant.
  - **Button:** Tweak the horizontal padding when size is `sm`.
  - **Snippets**
    - Slider: Add `showValue` prop to render the text value of the slider.
    - Select
      - Add `HiddenSelect` to ensure it works in form submissions.
      - Fix type inference is lost when using `SelectRoot` component from
        snippet
      - Fix issue where form data is not populated when using native form
        element
    - ColorMode: Fix type error when using the latest `next-themes`.
    - Provider: Forward props to `ColorModeProvider` powered by `next-themes`
      for better customization.

  - **Toggle:** Add `Toggle` component for toggling between two states. It
    composes the `Button` component.

## 3.0.2

### Patch Changes

- [`20b91bd`](https://github.com/chakra-ui/chakra-ui/commit/20b91bdc6134e83897fab058b0ff30fd23e61c5d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **InputAddon**:
  Fix issue with input addon not stretched correctly.
  - **Snippets / Toaster**: Improve toaster styling by adding
    `width={{ md: "sm" }}` to the toast root.

## 3.0.1

### Patch Changes

- [`c0020c9`](https://github.com/chakra-ui/chakra-ui/commit/c0020c984cba3b583875b7c1a34e8c7fb1a0d86a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  using `keyframe` interpolation in `animation` prop doesn't work

- [`7d4f898`](https://github.com/chakra-ui/chakra-ui/commit/7d4f8987e6b7d49440ecc9c1bd292c065d212267)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `scrollBehavior=outside` doesn't allow scrolling outside the dialog content

## 3.0.0

### Major Changes

- [#8153](https://github.com/chakra-ui/chakra-ui/pull/8153)
  [`7b6e66a`](https://github.com/chakra-ui/chakra-ui/commit/7b6e66a15b08ad27e8458a009c3fb15ee738ca37)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Prepares the ground
  for the next version Chakra that leverages Ark UI.

  **User Facing**
  - Consolidate all component packages into a single package
  - Remove all deprecated components and APIs
  - Simplify the Changelogs for all v2 releases

  **Infrastructure**
  - Simplify the repo infrastructure and release process
  - Migrate from `jest` to `vitest`
  - Migrate from `tsup` to custom `rollup` setup for better bundling strategy

- [#8815](https://github.com/chakra-ui/chakra-ui/pull/8815)
  [`806be96`](https://github.com/chakra-ui/chakra-ui/commit/806be96aa3be56399af7fb697bbbb92b2533fffd)
  Thanks [@isBatak](https://github.com/isBatak)! - Remove the `@chakra-ui/hooks`
  package in favour of using dedicated, robust libraries like `react-use` and
  `usehooks-ts`

### Minor Changes

- [#8121](https://github.com/chakra-ui/chakra-ui/pull/8121)
  [`170198f`](https://github.com/chakra-ui/chakra-ui/commit/170198fc3936ad34f8136a2da173c12d9dc3dc36)
  Thanks [@kkieninger](https://github.com/kkieninger)! - ### Fixed
  - Fix hard-coded z-index for Menu in favor of one defined from the theme
  - Fix problem with leading and trailing spaces when getting initials for the
    Avatar component
  - Suppress unnecessary re-renders of Checkbox and Radio component

  ### Added
  - Add CSS `accentColor` property to style props
  - Add support for `asChild` in chakra factory
  - Export `toastStore` from `toast` component
  - Upgrade `framer-motion` to allow for skipAnimations
  - Add component namespace to reduce imports and provide better composition
  - Modal, Drawer: Add default `preserveScrollBarGap`

  ### Changed

  Redesign the component themes and anatomy

- [`192c6b1`](https://github.com/chakra-ui/chakra-ui/commit/192c6b1c0981b9bbb147fda4ad2dd288c624c78c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new fieldset
  component

- [`07b04b1`](https://github.com/chakra-ui/chakra-ui/commit/07b04b1c506995f6f276f5f80a93d09d89b92fce)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **[NEW]:** Add
  `RatingGroup`, `SegmentControl`
  - **[NEW]:** Add `EmptyState` component for empty states
  - **[NEW]:** Add `RadioCard` and `CheckboxCard` components for card-based
    selection

- [#8568](https://github.com/chakra-ui/chakra-ui/pull/8568)
  [`5fd993b`](https://github.com/chakra-ui/chakra-ui/commit/5fd993bfbfd82f340646b3aa55fccc4d633834a7)
  Thanks [@isBatak](https://github.com/isBatak)! - Add Collapsible recipe with
  default open/close animation

- [`3fc49ca`](https://github.com/chakra-ui/chakra-ui/commit/3fc49ca37df42e793d84afd4bc857c568e2e8b5a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `FormatNumber` and `FormatByte` components

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - ### Motion Styles

  Add support for `motionStyle` props.

  The idea is to pair them with text styles and layer styles to create this
  three-part mixin that can make your styles a lot cleaner.

  Motion styles focus solely on animations, allowing you to orchestrate
  animation properties.

  ```jsx
  import { defineMotionStyles } from "@chakra-ui/react"

  export const motionStyles = defineMotionStyles({
    "slide-fade-in": {
      value: {
        transformOrigin: "var(--transform-origin)",
        animationDuration: "fast",
        "&[data-placement^=top]": {
          animationName: "slide-from-top, fade-in",
        },
        "&[data-placement^=bottom]": {
          animationName: "slide-from-bottom, fade-in",
        },
        "&[data-placement^=left]": {
          animationName: "slide-from-left, fade-in",
        },
        "&[data-placement^=right]": {
          animationName: "slide-from-right, fade-in",
        },
      },
    },
  })
  ```

  ### Built-in Keyframe Animations

  Chakra new provides built-in keyframe animations that you can use to create
  your own motion styles.

  **Slide:** `slide-from-top`, `slide-from-bottom`, `slide-from-left`,
  `slide-from-right`, `slide-to-top`, `slide-to-bottom`, `slide-to-left`,
  `slide-to-right`

  **Slide Full:** `slide-from-top-full`, `slide-from-bottom-full`,
  `slide-from-left-full`, `slide-from-right-full`, `slide-to-top-full`,
  `slide-to-bottom-full`, `slide-to-left-full`, `slide-to-right-full`

  **Fade:** `fade-in`, `fade-out`

  **Scale:** `scale-in`, `scale-out`

  You can compose these animations using the `animationName` property in your
  motion styles to create really cool animations. No JS required.

  ```jsx
  <Box animationName="slide-from-top, fade-in" animationDuration="fast">
    Slide from top and fade in
  </Box>
  ```

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  built-in layer styles to help prototype faster with automatic dark mode.
  Paired with `colorPalette`, you can create beautiful designs with little code
  that adapts to dark mode automatically.

  **Fill Layer Styles:** `fill.muted`, `fill.solid`, `fill.surface`

  ```jsx
  <Box layerStyle="fill.muted" colorPalette="red">
    This is a subtle fill layer
  </Box>
  ```

  **Border Layer Styles:** `outline.muted`, `outline.solid`

  ```jsx
  <Box layerStyle="outline.muted" colorPalette="red">
    This is a subtle outline layer
  </Box>
  ```

  **Indicator Styles**: `indicator.top`, `indicator.end`, `indicator.bottom`,
  `indicator.start`

  ```jsx
  <Box layerStyle="indicator.top" colorPalette="red">
    This is a top indicator layer
  </Box>
  ```

  **Disabled Styles:** `disabled`

  ```jsx
  <Box _disabled={{ layerStyle: "disabled" }}>Disabled Button</Box>
  ```

  You can combine these layer styles to create very complex designs with little
  code.

  ```jsx
  <Box
    layerStyle="fill.muted"
    _hover={{ layerStyle: "outline.solid" }}
    colorPalette="red"
  >
    This is a complex layer
  </Box>
  ```

- [`de9c0a0`](https://github.com/chakra-ui/chakra-ui/commit/de9c0a0d78f70db1fb246ea8ec377e57e10919e7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `DataList`
  component

- [`e77a9b8`](https://github.com/chakra-ui/chakra-ui/commit/e77a9b81ecd765d0b0963e5f847a867dfd506363)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add new Timeline
  component to presenting chronological information or activities.
  - Trim generated `className` in the DOM.
  - Add `neutral` status to `Alert` component

- [`763329e`](https://github.com/chakra-ui/chakra-ui/commit/763329ebdca2a9d4b7295d94fff3d2265a793c99)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add preset and
  preset-base entrypoints.
  - The `preset` entrypoint exposes the default theme and recipes for Chakra.
  - The `preset-base` entrypoint exposes the base utilities and conditions used
    internally.

- [`925cfd9`](https://github.com/chakra-ui/chakra-ui/commit/925cfd99ce0a09c4145b81c17605e882c4aa1840)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add ActionBar,
  Status, Rating, Pagination components

- [`e9a1537`](https://github.com/chakra-ui/chakra-ui/commit/e9a1537579e80071cc00722a5f707768524f675c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - BREAKING: Change
  signature of `useRecipe`, `useSlotRecipe`, `createSlotRecipeContext`

  ### createSlotRecipeContext

  Before:

  ```tsx
  const { withProvider, withContext } = createSlotRecipeContext("accordion")
  ```

  After:

  ```tsx
  const { withProvider, withContext } = createSlotRecipeContext({
    key: "accordion",
  })
  ```

  ### useSlotRecipe

  Before:

  ```tsx
  const recipe = useSlotRecipe("accordion")
  ```

  After:

  ```tsx
  const recipe = useSlotRecipe({ key: "accordion" })
  ```

- [`3908155`](https://github.com/chakra-ui/chakra-ui/commit/3908155e291b14468c12711abc9e45e94c904358)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `createStyleContext` to `createSlotRecipeContext`

- [`c654ee3`](https://github.com/chakra-ui/chakra-ui/commit/c654ee31fff590be2ec132a30deb2be399af7035)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve performance
  of styled components to avoid unneeded re-renders.

- [`edec8f7`](https://github.com/chakra-ui/chakra-ui/commit/edec8f79a7e444987a0de0fb43171636d14a6b35)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add clipboard
  composition

- [`5093e18`](https://github.com/chakra-ui/chakra-ui/commit/5093e186a94f9c73452dd346fcf8becb57c21140)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add cursor pointer
  to button

- [`4c6838c`](https://github.com/chakra-ui/chakra-ui/commit/4c6838c5e6c262da6b573c8576595bb8cedc5452)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Rename `onLabel`
  and `offLabel` to `trackLabel`
  - Add support for `thumbLabel` prop for rendering an icon within thumb

- [#8393](https://github.com/chakra-ui/chakra-ui/pull/8393)
  [`623e558`](https://github.com/chakra-ui/chakra-ui/commit/623e558ac22f84e6250387d0971aafe9713667a6)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Integrate Ark UI
  components to reduce maintenance surface.
  - Add `FileUpload` component
  - Remove `trigger=hover` in favor of `HoverCard`
  - Replace `Tooltip`, `Popover` and `HoverCard` with those from Ark UI

- [`945a777`](https://github.com/chakra-ui/chakra-ui/commit/945a7774ad138a9b77a36ef46fdbb501addfe1db)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - BREAKING: Integrate
  Ark v4. This mostly affects the custom select component that requires the use
  of `createListCollection` now.

- [`c26acf0`](https://github.com/chakra-ui/chakra-ui/commit/c26acf01608ad8ef1b4bb7547c97fa111026ecf7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  cursor token type

- [`55c0839`](https://github.com/chakra-ui/chakra-ui/commit/55c08393b46e07c0f229ccd0e448863e2daf3ccf)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Move the `Prose`
  component to snippets so it can be customized by the user.

- [`952647a`](https://github.com/chakra-ui/chakra-ui/commit/952647a1767df596d08f91fd3b50c28e8edc22e7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `CardTitle` and
  `CardDescription` components

- [`f4762bf`](https://github.com/chakra-ui/chakra-ui/commit/f4762bf087a8aac240c83093adde0f84e37a0456)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  merging multiple system configs into one within `createSystem`

  Before:

  ```tsx
  const config = mergeConfigs(defaultConfig, customConfig)
  export const system = createSystem(config)
  ```

  After:

  ```tsx
  const system = createSystem(defaultConfig, customConfig)
  ```

- [#8218](https://github.com/chakra-ui/chakra-ui/pull/8218)
  [`a89c598`](https://github.com/chakra-ui/chakra-ui/commit/a89c598ed822bf11efc519f8789fa7c145e3bba0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  custom theme conditions or pseudo props via `theme.conditions`

  ```ts
  // theme.ts

  const theme = extendTheme({
    conditions: {
      _closed: "[data-state='closed']", // pseudo prop
    },
  })
  ```

  This allows you to use the pseudo prop in your components

  ```jsx
  <Box data-state="closed" _closed={{ bg: "red.200" }}>
    This box is closed
  </Box>
  ```

  **For TypeScript users**, you need to use the Chakra CLI to generate the types
  for your custom conditions.

  ```sh
  pnpm chakra-cli tokens src/theme/index.ts
  ```

- [`c2f45ca`](https://github.com/chakra-ui/chakra-ui/commit/c2f45cac80ab9431dd416fe4405bd9252f401b9f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `Fieldset.Control` to `Fieldset.Content`

- [`1738b90`](https://github.com/chakra-ui/chakra-ui/commit/1738b901122932b664f6a4c06701cfab4c00afd2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Icon: Set
  `asChild` to `true` by default to reduce repetition
  - All components
    - Ensure consistent sizing convention (units of 4px). Smaller elements start
      at 20px, larger elements start at 40px
    - Ensure focus ring matches the colorPalette

  - Input, Textarea: Rename `filled` variant to `subtle`
  - Tags: Add new `Tag.StartElement` and `Tag.EndElement` components to allow
    for easier styling of the start and end elements

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Redesign `Stepper`
  component. It's now called `Steps` and manages the state internally, no need
  to use `useSteps` anymore.

  We've also improved the accessibility of the component by leveraging the tabs
  pattern and adding the required ARIA attributes.

  ```tsx
  <Steps.Root defaultIndex={0} count={2}>
    <Steps.List>
      <Steps.Item index={0}>
        <Steps.Trigger>
          <Steps.Title>Step 1</Steps.Title>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>

      <Steps.Item index={1}>
        <Steps.Trigger>
          <Steps.Title>Step 2</Steps.Title>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>
    </Steps.List>

    <Steps.Content index={0}>Step 1</Steps.Content>
    <Steps.Content index={1}>Step 2</Steps.Content>
    <Steps.CompleteContent>Complete</Steps.CompleteContent>
  </Steps.Root>
  ```

  Using the CLI, you can also scaffold an already composed stepper component

  ```sh
  chakra composition add steps
  ```

- [`548470d`](https://github.com/chakra-ui/chakra-ui/commit/548470dd4306dd39d76555e172da64fd1861fdc5)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add custom select
  from Ark UI and design recipe

- [`8b110da`](https://github.com/chakra-ui/chakra-ui/commit/8b110dafa8c3db069254ea3e01937165f5bd9321)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Support inlining
  recipe in `createRecipeContext` and `createSlotRecipeContext` for better DX
  when shipping libraries based on Chakra.

  This reduces the need for using the Chakra CLI to generate types for custom
  components.

- [`05793a2`](https://github.com/chakra-ui/chakra-ui/commit/05793a2d15f22b7caa3fb19f93c2a6e1482e5bd0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Make `gray` the
  default color palette.
  - Change avatar sm size to `36px` for consistency.
  - Move `bg` for outline component variants.

- [`43f2c7d`](https://github.com/chakra-ui/chakra-ui/commit/43f2c7d857c8fe3cab911891200fdc75d1aa782d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **CheckboxCard
  [New]**

  Add support for a new `CheckboxCard` component that can be used to render a
  card with a checkbox.

  ```jsx
  <CheckboxCard.Root>
    <CheckboxCard.Control>
      <Stack gap="0" flex="1">
        <CheckboxCard.Label>Checkbox</CheckboxCard.Label>
        <Text>Some description</Text>
      </Stack>

      <CheckboxCard.HiddenInput />
      <CheckboxCard.Indicator />
    </CheckboxCard.Control>
  </CheckboxCard.Root>
  ```

  - **Checkmark [New]**

    Add new checkmark component for rendering a static checkmark icon with the
    `checked`, `disabled`, and `indeterminate` state baked in.

  ```jsx
  <Stack>
    <Checkmark />
    <Checkmark checked />
    <Checkmark indeterminate />
    <Checkmark disabled />
    <Checkmark checked disabled />
    <Checkmark indeterminate disabled />
  </Stack>
  ```

  - **EmptyState [New]**

    Add new `EmptyState` component for rendering an empty state message with a
    title, description, and optional action button.

  ```jsx
  <EmptyState.Root>
    <EmptyState.Content>
      <EmptyState.Indicator>
        <HiTemplate />
      </EmptyState.Indicator>

      <VStack textAlign="center">
        <Text fontWeight="medium">No template found</Text>
        <Text fontSize="sm" color="fg.muted">
          Try creating a new template with the button below
        </Text>
      </VStack>

      <Button variant="outline">
        <HiPlus /> Create Template
      </Button>
    </EmptyState.Content>
  </EmptyState.Root>
  ```

- [`e119ae9`](https://github.com/chakra-ui/chakra-ui/commit/e119ae94088a4ab84cf72559fe75621b30f9f4f7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `motionStyle` to `animationStyle` for better intuitiveness

- [#8575](https://github.com/chakra-ui/chakra-ui/pull/8575)
  [`d4522d9`](https://github.com/chakra-ui/chakra-ui/commit/d4522d92bca44a79baa404340426b2783d283e2e)
  Thanks [@isBatak](https://github.com/isBatak)! - Align theme recipe name with
  panda

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `focusRing` and `focusRingColor` style props that allow to quickly style focus
  visible state of form controls.

  The focus ring values can be either `extend` or `contain`

  ```jsx
  <Box asChild focusRing="extend" focusRingColor="pink.500">
    <input type="text" />
  </Box>
  ```

- [`4ff153f`](https://github.com/chakra-ui/chakra-ui/commit/4ff153fd9b449d3e43561b7daceaadfe3c925b08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Speed up
  intellisence for style props, and add support for `strictTokens` in the CLI.

- [`47a8a9e`](https://github.com/chakra-ui/chakra-ui/commit/47a8a9ebb3fe89d168850b501414da5e8648f5c2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add `inherit` to
  Spinner recipe size
  - Refactor button and link button snippets

- [`b6d1d0d`](https://github.com/chakra-ui/chakra-ui/commit/b6d1d0db60644fc43d04e6d40e86b6dba659457a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Simplify spinner
  component to use less custom props.
  - Removed `emptyColor`, prefer to use `--spinner-track-color`
  - Removed `speed`, prefer to use `animationDuration`
  - Removed `thickness`, prefer to use `borderWidth`

- [#8218](https://github.com/chakra-ui/chakra-ui/pull/8218)
  [`a89c598`](https://github.com/chakra-ui/chakra-ui/commit/a89c598ed822bf11efc519f8789fa7c145e3bba0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `_open` and `_closed` pseudo props for styling their respective selectors.
  - `_open`: `&[data-state=open], &[open]`
  - `_closed`: `&[data-state=closed]`
  - `_groupOpen`: `[data-group][data-state=open] &`
  - `_groupClosed`: `[data-group][data-state=closed] &`

  Extend the existing pseudo props to support new selectors`
  - `_placeholder` now supports `&[data-placeholder]`
  - `_placeholderShow` now supports `&[data-placeholder-shown]`
  - `_fullscreen` now supports `&[data-fullscreen]`
  - `_empty` now supports `&[data-empty]`
  - `_expanded` now supports `&[data-state=expanded]`
  - `_checked` now supports `&[data-state-checked]`

- [#8569](https://github.com/chakra-ui/chakra-ui/pull/8569)
  [`eb26857`](https://github.com/chakra-ui/chakra-ui/commit/eb2685735e25d6790d14d28653c792b9572c080e)
  Thanks [@isBatak](https://github.com/isBatak)! - Fix the `boxSize` type to
  allow number values.

- [`47b3b5a`](https://github.com/chakra-ui/chakra-ui/commit/47b3b5af95e711f78a5e8452cf4a8debe8e76975)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Support array in
  conditions object. This matches the API in Panda CSS and allow users to define
  complex selectors like media hover queries.

- [`e4f2df0`](https://github.com/chakra-ui/chakra-ui/commit/e4f2df05a44d39cb951193cad771bc3f6f917bf2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `Prose`
  component to help style markdown content.

- [`c243698`](https://github.com/chakra-ui/chakra-ui/commit/c243698a30a47c189b7d1c9903feb888055bdff5)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add
  referrerPolicy to Avatar component.
  - Add CheckboxDescription, CheckboxCardDescription and RadioCardDescription
  - Swap `muted` and `subtle` color tokens

### Patch Changes

- [`be98566`](https://github.com/chakra-ui/chakra-ui/commit/be98566181ca98871eb3e94d3fb2a9be29b73388)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix checkbox and
  toast on mobile

- [`c941971`](https://github.com/chakra-ui/chakra-ui/commit/c9419714db8b50b2cad3f478d90d4be4268da48f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Convert `Tabs`
  component to use Ark UI
  - Convert `NumberInput` to use Ark UI

- [#8795](https://github.com/chakra-ui/chakra-ui/pull/8795)
  [`4408573`](https://github.com/chakra-ui/chakra-ui/commit/4408573683c0f78eed28413e749701d2da937b06)
  Thanks [@TylerAPfledderer](https://github.com/TylerAPfledderer)! - Adds style
  prop names to `LayerStyleProperty` union type

- [`83366c4`](https://github.com/chakra-ui/chakra-ui/commit/83366c43e42d7d4d385bbb3d85051768b0e03be7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix regression in
  `mergeConfigs`
  - Decompose `Field` components into smaller components, which can be
    optionally used with `Field`
    - `Label` which is a generic label component
    - `ErrorMessage` which is a generic error message component
    - `HelpText` which is a generic help text component

  - **Refactor components to use Ark UI:** Avatar, Progress, CircularProgress,
    PinInput

- [`0ae054d`](https://github.com/chakra-ui/chakra-ui/commit/0ae054d3745339bd7bdae83b19a7be42957f0f59)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `hideFrom` and `hideBelow` doesn't show any autocompletions

- [`0a03bcc`](https://github.com/chakra-ui/chakra-ui/commit/0a03bcc602f36b2901f53e4e03e6498d28bd8fa6)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix circular
  progress element types
  - Ensure consistent exports in components

- [#8617](https://github.com/chakra-ui/chakra-ui/pull/8617)
  [`7e9fbf0`](https://github.com/chakra-ui/chakra-ui/commit/7e9fbf06db6286220451ba9c4d0784e4e4be3dac)
  Thanks [@isBatak](https://github.com/isBatak)! - Refactor text-styles to use
  tokens instead of raw values.

- [`6d4cbbe`](https://github.com/chakra-ui/chakra-ui/commit/6d4cbbef2a48cc6a62c9e5ce548fc54426b2ed62)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix ES module
  interop for @emotion/is-prop-value that makes Jest throw error.

- [#8857](https://github.com/chakra-ui/chakra-ui/pull/8857)
  [`fdc2b9b`](https://github.com/chakra-ui/chakra-ui/commit/fdc2b9b0903dd75f0ddfe6bdf1e5a626d436f84c)
  Thanks [@stevensecreti](https://github.com/stevensecreti)! - update mapObject
  util to not call fn provided on nullish values

- [`788f493`](https://github.com/chakra-ui/chakra-ui/commit/788f4937e4e3d3774d260030705859eeb56242c0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  media query css order is inconsistent with v2

- [`87cf70c`](https://github.com/chakra-ui/chakra-ui/commit/87cf70cc161d1b38f44a5989a5d84867d0e7e4b1)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Revert text recipe
  to prevent color regressions

- [#8740](https://github.com/chakra-ui/chakra-ui/pull/8740)
  [`d5a225f`](https://github.com/chakra-ui/chakra-ui/commit/d5a225f1bc3eca8be67a69b78429481cf802372b)
  Thanks [@Pagebakers](https://github.com/Pagebakers)! - Use correct extension
  for ESM exports

- [#8905](https://github.com/chakra-ui/chakra-ui/pull/8905)
  [`807a581`](https://github.com/chakra-ui/chakra-ui/commit/807a581715ed44a279edb042a396fb9c971d6955)
  Thanks [@stevensecreti](https://github.com/stevensecreti)! - Added transform
  function to backgroundClip to appropriately handle 'text' value

- [#8739](https://github.com/chakra-ui/chakra-ui/pull/8739)
  [`651561b`](https://github.com/chakra-ui/chakra-ui/commit/651561bd43dd90894203e22d36b125453016f5f3)
  Thanks [@Pagebakers](https://github.com/Pagebakers)! - Added /anatomy to
  exports

- [#8792](https://github.com/chakra-ui/chakra-ui/pull/8792)
  [`4dd77ec`](https://github.com/chakra-ui/chakra-ui/commit/4dd77ecbcb2a993e771fab12a8eb8ca0a6eb69c7)
  Thanks [@TylerAPfledderer](https://github.com/TylerAPfledderer)! - Updates the
  exposed list of slot anatomy to ensure all anatomy is included for use in
  type-checking extend recipe configs.

- [`bffb68f`](https://github.com/chakra-ui/chakra-ui/commit/bffb68f4fdedf4a438a0e56406315b44b98c6011)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Pagination:**
  Fix issue page props were not forwarded correctly.
  - **PinInput:** Fix issue mask props were not forwarded correctly.

- [#8601](https://github.com/chakra-ui/chakra-ui/pull/8601)
  [`1867d66`](https://github.com/chakra-ui/chakra-ui/commit/1867d6628fa83c97eba5a30c7bf4238dd2c20c09)
  Thanks [@isBatak](https://github.com/isBatak)! - Fix `blur` property token
  conversion to CSS variable.

- [`32a454d`](https://github.com/chakra-ui/chakra-ui/commit/32a454d0c2ffc67a9f09210d591f68b052e889e9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add missing
  `use client` directives to several components

- [#8854](https://github.com/chakra-ui/chakra-ui/pull/8854)
  [`388716d`](https://github.com/chakra-ui/chakra-ui/commit/388716daa185a7c93d5fa5375712aa1e9b788a8d)
  Thanks [@codebutler](https://github.com/codebutler)! - Fix issue where target
  was not passed to link overlay

- [#8475](https://github.com/chakra-ui/chakra-ui/pull/8475)
  [`9224f4e`](https://github.com/chakra-ui/chakra-ui/commit/9224f4e16299ab6eee7dbc9b1ba3bc6723f00046)
  Thanks [@ryo-manba](https://github.com/ryo-manba)! - Add `aria-current`
  attribute to stepper

## 3.0.0-next.32

### Minor Changes

- [`05793a2`](https://github.com/chakra-ui/chakra-ui/commit/05793a2d15f22b7caa3fb19f93c2a6e1482e5bd0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Make `gray` the
  default color palette.
  - Change avatar sm size to `36px` for consistency.
  - Move `bg` for outline component variants.

- [`c243698`](https://github.com/chakra-ui/chakra-ui/commit/c243698a30a47c189b7d1c9903feb888055bdff5)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add
  referrerPolicy to Avatar component.
  - Add CheckboxDescription, CheckboxCardDescription and RadioCardDescription
  - Swap `muted` and `subtle` color tokens

## 3.0.0-next.31

### Minor Changes

- [`47a8a9e`](https://github.com/chakra-ui/chakra-ui/commit/47a8a9ebb3fe89d168850b501414da5e8648f5c2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add `inherit` to
  Spinner recipe size
  - Refactor button and link button snippets

## 3.0.0-next.30

### Minor Changes

- [`1738b90`](https://github.com/chakra-ui/chakra-ui/commit/1738b901122932b664f6a4c06701cfab4c00afd2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Icon: Set
  `asChild` to `true` by default to reduce repetition
  - All components
    - Ensure consistent sizing convention (units of 4px). Smaller elements start
      at 20px, larger elements start at 40px
    - Ensure focus ring matches the colorPalette

  - Input, Textarea: Rename `filled` variant to `subtle`
  - Tags: Add new `Tag.StartElement` and `Tag.EndElement` components to allow
    for easier styling of the start and end elements

## 3.0.0-next.29

### Minor Changes

- [`c2f45ca`](https://github.com/chakra-ui/chakra-ui/commit/c2f45cac80ab9431dd416fe4405bd9252f401b9f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `Fieldset.Control` to `Fieldset.Content`

### Patch Changes

- [#8905](https://github.com/chakra-ui/chakra-ui/pull/8905)
  [`807a581`](https://github.com/chakra-ui/chakra-ui/commit/807a581715ed44a279edb042a396fb9c971d6955)
  Thanks [@stevensecreti](https://github.com/stevensecreti)! - Added transform
  function to backgroundClip to appropriately handle 'text' value

## 3.0.0-next.28

### Minor Changes

- [`47b3b5a`](https://github.com/chakra-ui/chakra-ui/commit/47b3b5af95e711f78a5e8452cf4a8debe8e76975)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Support array in
  conditions object. This matches the API in Panda CSS and allow users to define
  complex selectors like media hover queries.

## 3.0.0-next.27

### Minor Changes

- [`5093e18`](https://github.com/chakra-ui/chakra-ui/commit/5093e186a94f9c73452dd346fcf8becb57c21140)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add cursor pointer
  to button

- [`945a777`](https://github.com/chakra-ui/chakra-ui/commit/945a7774ad138a9b77a36ef46fdbb501addfe1db)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - BREAKING: Integrate
  Ark v4. This mostly affects the custom select component that requires the use
  of `createListCollection` now.

- [`c26acf0`](https://github.com/chakra-ui/chakra-ui/commit/c26acf01608ad8ef1b4bb7547c97fa111026ecf7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  cursor token type

### Patch Changes

- [#8857](https://github.com/chakra-ui/chakra-ui/pull/8857)
  [`fdc2b9b`](https://github.com/chakra-ui/chakra-ui/commit/fdc2b9b0903dd75f0ddfe6bdf1e5a626d436f84c)
  Thanks [@stevensecreti](https://github.com/stevensecreti)! - update mapObject
  util to not call fn provided on nullish values

- [#8854](https://github.com/chakra-ui/chakra-ui/pull/8854)
  [`388716d`](https://github.com/chakra-ui/chakra-ui/commit/388716daa185a7c93d5fa5375712aa1e9b788a8d)
  Thanks [@codebutler](https://github.com/codebutler)! - Fix issue where target
  was not passed to link overlay

## 3.0.0-next.26

### Patch Changes

- [`6d4cbbe`](https://github.com/chakra-ui/chakra-ui/commit/6d4cbbef2a48cc6a62c9e5ce548fc54426b2ed62)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix ES module
  interop for @emotion/is-prop-value that makes Jest throw error.

## 3.0.0-next.25

### Patch Changes

- [`788f493`](https://github.com/chakra-ui/chakra-ui/commit/788f4937e4e3d3774d260030705859eeb56242c0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  media query css order is inconsistent with v2

## 3.0.0-next.24

### Major Changes

- [#8815](https://github.com/chakra-ui/chakra-ui/pull/8815)
  [`806be96`](https://github.com/chakra-ui/chakra-ui/commit/806be96aa3be56399af7fb697bbbb92b2533fffd)
  Thanks [@isBatak](https://github.com/isBatak)! - Remove the `@chakra-ui/hooks`
  package in favour of using dedicated, robust libraries like `react-use` and
  `usehooks-ts`

## 3.0.0-next.23

### Minor Changes

- [`edec8f7`](https://github.com/chakra-ui/chakra-ui/commit/edec8f79a7e444987a0de0fb43171636d14a6b35)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add clipboard
  composition

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.23
  - @chakra-ui/utils@3.0.0-next.23

## 3.0.0-next.22

### Minor Changes

- [`55c0839`](https://github.com/chakra-ui/chakra-ui/commit/55c08393b46e07c0f229ccd0e448863e2daf3ccf)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Move the `Prose`
  component to snippets so it can be customized by the user.

### Patch Changes

- [`be98566`](https://github.com/chakra-ui/chakra-ui/commit/be98566181ca98871eb3e94d3fb2a9be29b73388)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix checkbox and
  toast on mobile

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.22
  - @chakra-ui/utils@3.0.0-next.22

## 3.0.0-next.21

### Minor Changes

- [`192c6b1`](https://github.com/chakra-ui/chakra-ui/commit/192c6b1c0981b9bbb147fda4ad2dd288c624c78c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add new fieldset
  component

### Patch Changes

- [#8795](https://github.com/chakra-ui/chakra-ui/pull/8795)
  [`4408573`](https://github.com/chakra-ui/chakra-ui/commit/4408573683c0f78eed28413e749701d2da937b06)
  Thanks [@TylerAPfledderer](https://github.com/TylerAPfledderer)! - Adds style
  prop names to `LayerStyleProperty` union type

- [#8792](https://github.com/chakra-ui/chakra-ui/pull/8792)
  [`4dd77ec`](https://github.com/chakra-ui/chakra-ui/commit/4dd77ecbcb2a993e771fab12a8eb8ca0a6eb69c7)
  Thanks [@TylerAPfledderer](https://github.com/TylerAPfledderer)! - Updates the
  exposed list of slot anatomy to ensure all anatomy is included for use in
  type-checking extend recipe configs.
- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.21
  - @chakra-ui/utils@3.0.0-next.21

## 3.0.0-next.20

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.20
  - @chakra-ui/utils@3.0.0-next.20

## 3.0.0-next.19

### Minor Changes

- [`4c6838c`](https://github.com/chakra-ui/chakra-ui/commit/4c6838c5e6c262da6b573c8576595bb8cedc5452)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Rename `onLabel`
  and `offLabel` to `trackLabel`
  - Add support for `thumbLabel` prop for rendering an icon within thumb

- [`f4762bf`](https://github.com/chakra-ui/chakra-ui/commit/f4762bf087a8aac240c83093adde0f84e37a0456)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  merging multiple system configs into one within `createSystem`

  Before:

  ```tsx
  const config = mergeConfigs(defaultConfig, customConfig)
  export const system = createSystem(config)
  ```

  After:

  ```tsx
  const system = createSystem(defaultConfig, customConfig)
  ```

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.19
  - @chakra-ui/utils@3.0.0-next.19

## 3.0.0-next.18

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.18
  - @chakra-ui/utils@3.0.0-next.18

## 3.0.0-next.17

### Minor Changes

- [`e9a1537`](https://github.com/chakra-ui/chakra-ui/commit/e9a1537579e80071cc00722a5f707768524f675c)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - BREAKING: Change
  signature of `useRecipe`, `useSlotRecipe`, `createSlotRecipeContext`

  ### createSlotRecipeContext

  Before:

  ```tsx
  const { withProvider, withContext } = createSlotRecipeContext("accordion")
  ```

  After:

  ```tsx
  const { withProvider, withContext } = createSlotRecipeContext({
    key: "accordion",
  })
  ```

  ### useSlotRecipe

  Before:

  ```tsx
  const recipe = useSlotRecipe("accordion")
  ```

  After:

  ```tsx
  const recipe = useSlotRecipe({ key: "accordion" })
  ```

- [`8b110da`](https://github.com/chakra-ui/chakra-ui/commit/8b110dafa8c3db069254ea3e01937165f5bd9321)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Support inlining
  recipe in `createRecipeContext` and `createSlotRecipeContext` for better DX
  when shipping libraries based on Chakra.

  This reduces the need for using the Chakra CLI to generate types for custom
  components.

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.17
  - @chakra-ui/utils@3.0.0-next.17

## 3.0.0-next.16

### Patch Changes

- [#8740](https://github.com/chakra-ui/chakra-ui/pull/8740)
  [`d5a225f`](https://github.com/chakra-ui/chakra-ui/commit/d5a225f1bc3eca8be67a69b78429481cf802372b)
  Thanks [@Pagebakers](https://github.com/Pagebakers)! - Use correct extension
  for ESM exports

- [#8739](https://github.com/chakra-ui/chakra-ui/pull/8739)
  [`651561b`](https://github.com/chakra-ui/chakra-ui/commit/651561bd43dd90894203e22d36b125453016f5f3)
  Thanks [@Pagebakers](https://github.com/Pagebakers)! - Added /anatomy to
  exports

- Updated dependencies
  [[`d5a225f`](https://github.com/chakra-ui/chakra-ui/commit/d5a225f1bc3eca8be67a69b78429481cf802372b)]:
  - @chakra-ui/hooks@3.0.0-next.16
  - @chakra-ui/utils@3.0.0-next.16

## 3.0.0-next.15

### Minor Changes

- [`e119ae9`](https://github.com/chakra-ui/chakra-ui/commit/e119ae94088a4ab84cf72559fe75621b30f9f4f7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `motionStyle` to `animationStyle` for better intuitiveness

### Patch Changes

- [`87cf70c`](https://github.com/chakra-ui/chakra-ui/commit/87cf70cc161d1b38f44a5989a5d84867d0e7e4b1)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Revert text recipe
  to prevent color regressions

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.15
  - @chakra-ui/utils@3.0.0-next.15

## 3.0.0-next.14

### Minor Changes

- [`3908155`](https://github.com/chakra-ui/chakra-ui/commit/3908155e291b14468c12711abc9e45e94c904358)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Rename
  `createStyleContext` to `createSlotRecipeContext`

- [`952647a`](https://github.com/chakra-ui/chakra-ui/commit/952647a1767df596d08f91fd3b50c28e8edc22e7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `CardTitle` and
  `CardDescription` components

- [`b6d1d0d`](https://github.com/chakra-ui/chakra-ui/commit/b6d1d0db60644fc43d04e6d40e86b6dba659457a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Simplify spinner
  component to use less custom props.
  - Removed `emptyColor`, prefer to use `--spinner-track-color`
  - Removed `speed`, prefer to use `animationDuration`
  - Removed `thickness`, prefer to use `borderWidth`

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.14
  - @chakra-ui/utils@3.0.0-next.14

## 3.0.0-next.13

### Minor Changes

- [`3fc49ca`](https://github.com/chakra-ui/chakra-ui/commit/3fc49ca37df42e793d84afd4bc857c568e2e8b5a)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `FormatNumber` and `FormatByte` components

### Patch Changes

- [`bffb68f`](https://github.com/chakra-ui/chakra-ui/commit/bffb68f4fdedf4a438a0e56406315b44b98c6011)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **Pagination:**
  Fix issue page props were not forwarded correctly.
  - **PinInput:** Fix issue mask props were not forwarded correctly.
- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.13
  - @chakra-ui/utils@3.0.0-next.13

## 3.0.0-next.12

### Patch Changes

- [`0ae054d`](https://github.com/chakra-ui/chakra-ui/commit/0ae054d3745339bd7bdae83b19a7be42957f0f59)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Fix issue where
  `hideFrom` and `hideBelow` doesn't show any autocompletions

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.12
  - @chakra-ui/utils@3.0.0-next.12

## 3.0.0-next.11

### Minor Changes

- [`e77a9b8`](https://github.com/chakra-ui/chakra-ui/commit/e77a9b81ecd765d0b0963e5f847a867dfd506363)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Add new Timeline
  component to presenting chronological information or activities.
  - Trim generated `className` in the DOM.
  - Add `neutral` status to `Alert` component

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.11
  - @chakra-ui/utils@3.0.0-next.11

## 3.0.0-next.10

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.10
  - @chakra-ui/utils@3.0.0-next.10

## 3.0.0-next.9

### Minor Changes

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - ### Motion Styles

  Add support for `motionStyle` props.

  The idea is to pair them with text styles and layer styles to create this
  three-part mixin that can make your styles a lot cleaner.

  Motion styles focus solely on animations, allowing you to orchestrate
  animation properties.

  ```jsx
  import { defineMotionStyles } from "@chakra-ui/react"

  export const motionStyles = defineMotionStyles({
    "slide-fade-in": {
      value: {
        transformOrigin: "var(--transform-origin)",
        animationDuration: "fast",
        "&[data-placement^=top]": {
          animationName: "slide-from-top, fade-in",
        },
        "&[data-placement^=bottom]": {
          animationName: "slide-from-bottom, fade-in",
        },
        "&[data-placement^=left]": {
          animationName: "slide-from-left, fade-in",
        },
        "&[data-placement^=right]": {
          animationName: "slide-from-right, fade-in",
        },
      },
    },
  })
  ```

  ### Built-in Keyframe Animations

  Chakra new provides built-in keyframe animations that you can use to create
  your own motion styles.

  **Slide:** `slide-from-top`, `slide-from-bottom`, `slide-from-left`,
  `slide-from-right`, `slide-to-top`, `slide-to-bottom`, `slide-to-left`,
  `slide-to-right`

  **Slide Full:** `slide-from-top-full`, `slide-from-bottom-full`,
  `slide-from-left-full`, `slide-from-right-full`, `slide-to-top-full`,
  `slide-to-bottom-full`, `slide-to-left-full`, `slide-to-right-full`

  **Fade:** `fade-in`, `fade-out`

  **Scale:** `scale-in`, `scale-out`

  You can compose these animations using the `animationName` property in your
  motion styles to create really cool animations. No JS required.

  ```jsx
  <Box animationName="slide-from-top, fade-in" animationDuration="fast">
    Slide from top and fade in
  </Box>
  ```

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  built-in layer styles to help prototype faster with automatic dark mode.
  Paired with `colorPalette`, you can create beautiful designs with little code
  that adapts to dark mode automatically.

  **Fill Layer Styles:** `fill.muted`, `fill.solid`, `fill.surface`

  ```jsx
  <Box layerStyle="fill.muted" colorPalette="red">
    This is a subtle fill layer
  </Box>
  ```

  **Border Layer Styles:** `outline.muted`, `outline.solid`

  ```jsx
  <Box layerStyle="outline.muted" colorPalette="red">
    This is a subtle outline layer
  </Box>
  ```

  **Indicator Styles**: `indicator.top`, `indicator.end`, `indicator.bottom`,
  `indicator.start`

  ```jsx
  <Box layerStyle="indicator.top" colorPalette="red">
    This is a top indicator layer
  </Box>
  ```

  **Disabled Styles:** `disabled`

  ```jsx
  <Box _disabled={{ layerStyle: "disabled" }}>Disabled Button</Box>
  ```

  You can combine these layer styles to create very complex designs with little
  code.

  ```jsx
  <Box
    layerStyle="fill.muted"
    _hover={{ layerStyle: "outline.solid" }}
    colorPalette="red"
  >
    This is a complex layer
  </Box>
  ```

- [`c654ee3`](https://github.com/chakra-ui/chakra-ui/commit/c654ee31fff590be2ec132a30deb2be399af7035)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Improve performance
  of styled components to avoid unneeded re-renders.

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Redesign `Stepper`
  component. It's now called `Steps` and manages the state internally, no need
  to use `useSteps` anymore.

  We've also improved the accessibility of the component by leveraging the tabs
  pattern and adding the required ARIA attributes.

  ```tsx
  <Steps.Root defaultIndex={0} count={2}>
    <Steps.List>
      <Steps.Item index={0}>
        <Steps.Trigger>
          <Steps.Title>Step 1</Steps.Title>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>

      <Steps.Item index={1}>
        <Steps.Trigger>
          <Steps.Title>Step 2</Steps.Title>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>
    </Steps.List>

    <Steps.Content index={0}>Step 1</Steps.Content>
    <Steps.Content index={1}>Step 2</Steps.Content>
    <Steps.CompleteContent>Complete</Steps.CompleteContent>
  </Steps.Root>
  ```

  Using the CLI, you can also scaffold an already composed stepper component

  ```sh
  chakra composition add steps
  ```

- [`3ccbbdf`](https://github.com/chakra-ui/chakra-ui/commit/3ccbbdff6e9c48350461358fb898ea1a8a166c08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `focusRing` and `focusRingColor` style props that allow to quickly style focus
  visible state of form controls.

  The focus ring values can be either `extend` or `contain`

  ```jsx
  <Box asChild focusRing="extend" focusRingColor="pink.500">
    <input type="text" />
  </Box>
  ```

### Patch Changes

- [`0a03bcc`](https://github.com/chakra-ui/chakra-ui/commit/0a03bcc602f36b2901f53e4e03e6498d28bd8fa6)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix circular
  progress element types
  - Ensure consistent exports in components

- [#8617](https://github.com/chakra-ui/chakra-ui/pull/8617)
  [`7e9fbf0`](https://github.com/chakra-ui/chakra-ui/commit/7e9fbf06db6286220451ba9c4d0784e4e4be3dac)
  Thanks [@isBatak](https://github.com/isBatak)! - Refactor text-styles to use
  tokens instead of raw values.

- [#8601](https://github.com/chakra-ui/chakra-ui/pull/8601)
  [`1867d66`](https://github.com/chakra-ui/chakra-ui/commit/1867d6628fa83c97eba5a30c7bf4238dd2c20c09)
  Thanks [@isBatak](https://github.com/isBatak)! - Fix `blur` property token
  conversion to CSS variable.

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.9
  - @chakra-ui/utils@3.0.0-next.9

## 3.0.0-next.8

### Patch Changes

- [`32a454d`](https://github.com/chakra-ui/chakra-ui/commit/32a454d0c2ffc67a9f09210d591f68b052e889e9)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add missing
  `use client` directives to several components

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.8
  - @chakra-ui/utils@3.0.0-next.8

## 3.0.0-next.7

### Minor Changes

- [`4ff153f`](https://github.com/chakra-ui/chakra-ui/commit/4ff153fd9b449d3e43561b7daceaadfe3c925b08)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Speed up
  intellisence for style props, and add support for `strictTokens` in the CLI.

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.7
  - @chakra-ui/utils@3.0.0-next.7

## 3.0.0-next.6

### Minor Changes

- [`925cfd9`](https://github.com/chakra-ui/chakra-ui/commit/925cfd99ce0a09c4145b81c17605e882c4aa1840)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add ActionBar,
  Status, Rating, Pagination components

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.6
  - @chakra-ui/utils@3.0.0-next.6

## 3.0.0-next.5

### Minor Changes

- [`07b04b1`](https://github.com/chakra-ui/chakra-ui/commit/07b04b1c506995f6f276f5f80a93d09d89b92fce)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **[NEW]:** Add
  `RatingGroup`, `SegmentControl`
  - **[NEW]:** Add `EmptyState` component for empty states
  - **[NEW]:** Add `RadioCard` and `CheckboxCard` components for card-based
    selection

- [#8568](https://github.com/chakra-ui/chakra-ui/pull/8568)
  [`5fd993b`](https://github.com/chakra-ui/chakra-ui/commit/5fd993bfbfd82f340646b3aa55fccc4d633834a7)
  Thanks [@isBatak](https://github.com/isBatak)! - Add Collapsible recipe with
  default open/close animation

- [`43f2c7d`](https://github.com/chakra-ui/chakra-ui/commit/43f2c7d857c8fe3cab911891200fdc75d1aa782d)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - **CheckboxCard
  [New]**

  Add support for a new `CheckboxCard` component that can be used to render a
  card with a checkbox.

  ```jsx
  <CheckboxCard.Root>
    <CheckboxCard.Control>
      <Stack gap="0" flex="1">
        <CheckboxCard.Label>Checkbox</CheckboxCard.Label>
        <Text>Some description</Text>
      </Stack>

      <CheckboxCard.HiddenInput />
      <CheckboxCard.Indicator />
    </CheckboxCard.Control>
  </CheckboxCard.Root>
  ```

  - **Checkmark [New]**

    Add new checkmark component for rendering a static checkmark icon with the
    `checked`, `disabled`, and `indeterminate` state baked in.

  ```jsx
  <Stack>
    <Checkmark />
    <Checkmark checked />
    <Checkmark indeterminate />
    <Checkmark disabled />
    <Checkmark checked disabled />
    <Checkmark indeterminate disabled />
  </Stack>
  ```

  - **EmptyState [New]**

    Add new `EmptyState` component for rendering an empty state message with a
    title, description, and optional action button.

  ```jsx
  <EmptyState.Root>
    <EmptyState.Content>
      <EmptyState.Indicator>
        <HiTemplate />
      </EmptyState.Indicator>

      <VStack textAlign="center">
        <Text fontWeight="medium">No template found</Text>
        <Text fontSize="sm" color="fg.muted">
          Try creating a new template with the button below
        </Text>
      </VStack>

      <Button variant="outline">
        <HiPlus /> Create Template
      </Button>
    </EmptyState.Content>
  </EmptyState.Root>
  ```

- [#8575](https://github.com/chakra-ui/chakra-ui/pull/8575)
  [`d4522d9`](https://github.com/chakra-ui/chakra-ui/commit/d4522d92bca44a79baa404340426b2783d283e2e)
  Thanks [@isBatak](https://github.com/isBatak)! - Align theme recipe name with
  panda

- [#8569](https://github.com/chakra-ui/chakra-ui/pull/8569)
  [`eb26857`](https://github.com/chakra-ui/chakra-ui/commit/eb2685735e25d6790d14d28653c792b9572c080e)
  Thanks [@isBatak](https://github.com/isBatak)! - Fix the `boxSize` type to
  allow number values.

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.5
  - @chakra-ui/utils@3.0.0-next.5

## 3.0.0-next.4

### Minor Changes

- [`e4f2df0`](https://github.com/chakra-ui/chakra-ui/commit/e4f2df05a44d39cb951193cad771bc3f6f917bf2)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `Prose`
  component to help style markdown content.

### Patch Changes

- [#8475](https://github.com/chakra-ui/chakra-ui/pull/8475)
  [`9224f4e`](https://github.com/chakra-ui/chakra-ui/commit/9224f4e16299ab6eee7dbc9b1ba3bc6723f00046)
  Thanks [@ryo-manba](https://github.com/ryo-manba)! - Add aria-current
  attribute to stepper

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.4
  - @chakra-ui/utils@3.0.0-next.4

## 3.0.0-next.3

### Minor Changes

- [`de9c0a0`](https://github.com/chakra-ui/chakra-ui/commit/de9c0a0d78f70db1fb246ea8ec377e57e10919e7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add `DataList`
  component

- [`763329e`](https://github.com/chakra-ui/chakra-ui/commit/763329ebdca2a9d4b7295d94fff3d2265a793c99)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add preset and
  preset-base entrypoints.
  - The `preset` entrypoint exposes the default theme and recipes for Chakra.
  - The `preset-base` entrypoint exposes the base utilities and conditions used
    internally.

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.3
  - @chakra-ui/utils@3.0.0-next.3

## 3.0.0-next.2

### Patch Changes

- [`83366c4`](https://github.com/chakra-ui/chakra-ui/commit/83366c43e42d7d4d385bbb3d85051768b0e03be7)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Fix regression in
  `mergeConfigs`
  - Decompose `Field` component
  - Refactor `Avatar` to use Ark UI
  - Refactor `Progress` to use Ark UI
- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.2
  - @chakra-ui/utils@3.0.0-next.2

## 3.0.0-next.1

### Minor Changes

- [`548470d`](https://github.com/chakra-ui/chakra-ui/commit/548470dd4306dd39d76555e172da64fd1861fdc5)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add custom select
  from Ark UI and design recipe

### Patch Changes

- [`c941971`](https://github.com/chakra-ui/chakra-ui/commit/c9419714db8b50b2cad3f478d90d4be4268da48f)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Convert Tabs
  component to use Ark UI

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.1
  - @chakra-ui/utils@3.0.0-next.1

## 3.0.0-next.0

### Major Changes

- [#8153](https://github.com/chakra-ui/chakra-ui/pull/8153)
  [`7b6e66a`](https://github.com/chakra-ui/chakra-ui/commit/7b6e66a15b08ad27e8458a009c3fb15ee738ca37)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Prepares the ground
  for the next version Chakra that leverages Ark UI.

  **User Facing**
  - Consolidate all component packages into a single package
  - Remove all deprecated components and APIs
  - Simplify the Changelogs for all v2 releases

  **Infrastructure**
  - Simplify the repo infrastructure and release process
  - Migrate from `jest` to `vitest`
  - Migrate from `tsup` to custom `rollup` setup for better bundling strategy

### Minor Changes

- [#8121](https://github.com/chakra-ui/chakra-ui/pull/8121)
  [`170198f`](https://github.com/chakra-ui/chakra-ui/commit/170198fc3936ad34f8136a2da173c12d9dc3dc36)
  Thanks [@kkieninger](https://github.com/kkieninger)! - ### Fixed
  - Fix hard-coded z-index for Menu in favor of one defined from the theme
  - Fix problem with leading and trailing spaces when getting initials for the
    Avatar component
  - Suppress unnecessary re-renders of Checkbox and Radio component

  ### Added
  - Add CSS `accentColor` property to style props
  - Add support for `asChild` in chakra factory
  - Export `toastStore` from `toast` component
  - Upgrade `framer-motion` to allow for skipAnimations
  - Add component namespace to reduce imports and provide better composition
  - Modal, Drawer: Add default `preserveScrollBarGap`

  ### Changed

  Redesign the component themes and anatomy

- [#8393](https://github.com/chakra-ui/chakra-ui/pull/8393)
  [`623e558`](https://github.com/chakra-ui/chakra-ui/commit/623e558ac22f84e6250387d0971aafe9713667a6)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - - Integrate Ark UI
  components to reduce maintenance surface.
  - Add `FileUpload` component
  - Remove `trigger=hover` in favor of `HoverCard`
  - Replace `Tooltip`, `Popover` and `HoverCard` with those from Ark UI

- [#8218](https://github.com/chakra-ui/chakra-ui/pull/8218)
  [`a89c598`](https://github.com/chakra-ui/chakra-ui/commit/a89c598ed822bf11efc519f8789fa7c145e3bba0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  custom theme conditions or pseudo props via `theme.conditions`

  ```ts
  // theme.ts

  const theme = extendTheme({
    conditions: {
      _closed: "[data-state='closed']", // pseudo prop
    },
  })
  ```

  This allows you to use the pseudo prop in your components

  ```jsx
  <Box data-state="closed" _closed={{ bg: "red.200" }}>
    This box is closed
  </Box>
  ```

  **For TypeScript users**, you need to use the Chakra CLI to generate the types
  for your custom conditions.

  ```sh
  pnpm chakra-cli tokens src/theme/index.ts
  ```

- [#8218](https://github.com/chakra-ui/chakra-ui/pull/8218)
  [`a89c598`](https://github.com/chakra-ui/chakra-ui/commit/a89c598ed822bf11efc519f8789fa7c145e3bba0)
  Thanks [@segunadebayo](https://github.com/segunadebayo)! - Add support for
  `_open` and `_closed` pseudo props for styling their respective selectors.
  - `_open`: `&[data-state=open], &[open]`
  - `_closed`: `&[data-state=closed]`
  - `_groupOpen`: `[data-group][data-state=open] &`
  - `_groupClosed`: `[data-group][data-state=closed] &`

  Extend the existing pseudo props to support new selectors`
  - `_placeholder` now supports `&[data-placeholder]`
  - `_placeholderShow` now supports `&[data-placeholder-shown]`
  - `_fullscreen` now supports `&[data-fullscreen]`
  - `_empty` now supports `&[data-empty]`
  - `_expanded` now supports `&[data-state=expanded]`
  - `_checked` now supports `&[data-state-checked]`

### Patch Changes

- Updated dependencies []:
  - @chakra-ui/hooks@3.0.0-next.0
  - @chakra-ui/utils@3.0.0-next.0
