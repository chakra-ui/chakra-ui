import { comboboxAnatomy as arkComboboxAnatomy } from "@ark-ui/react"
import { accordionAnatomy as arkAccordionAnatomy } from "@ark-ui/react/accordion"
import { createAnatomy } from "@ark-ui/react/anatomy"
import { clipboardAnatomy as arkClipboardAnatomy } from "@ark-ui/react/clipboard"
import { colorPickerAnatomy as arkColorPickerAnatomy } from "@ark-ui/react/color-picker"
import { datePickerAnatomy as arkDatePickerAnatomy } from "@ark-ui/react/date-picker"
import { dialogAnatomy as arkDialogAnatomy } from "@ark-ui/react/dialog"
import { editableAnatomy as arkEditableAnatomy } from "@ark-ui/react/editable"
import { fieldAnatomy as arkFieldAnatomy } from "@ark-ui/react/field"
import { fieldsetAnatomy as arkFieldsetAnatomy } from "@ark-ui/react/fieldset"
import { fileUploadAnatomy as arkFileUploadAnatomy } from "@ark-ui/react/file-upload"
import { listboxAnatomy as arkListboxAnatomy } from "@ark-ui/react/listbox"
import { menuAnatomy as arkMenuAnatomy } from "@ark-ui/react/menu"
import { navigationMenuAnatomy as arkNavigationMenuAnatomy } from "@ark-ui/react/navigation-menu"
import { popoverAnatomy as arkPopoverAnatomy } from "@ark-ui/react/popover"
import { radioGroupAnatomy as arkRadioGroupAnatomy } from "@ark-ui/react/radio-group"
import { ratingGroupAnatomy as arkRatingGroupAnatomy } from "@ark-ui/react/rating-group"
import { selectAnatomy as arkSelectAnatomy } from "@ark-ui/react/select"
import { sliderAnatomy as arkSliderAnatomy } from "@ark-ui/react/slider"
import { splitterAnatomy as arkSplitterAnatomy } from "@ark-ui/react/splitter"
import { switchAnatomy as arkSwitchAnatomy } from "@ark-ui/react/switch"

export const accordionAnatomy = arkAccordionAnatomy.extendWith("itemBody")

export const actionBarAnatomy = createAnatomy("action-bar").parts(
  "positioner",
  "content",
  "separator",
  "selectionTrigger",
  "closeTrigger",
)

export const alertAnatomy = createAnatomy("alert").parts(
  "title",
  "description",
  "root",
  "indicator",
  "content",
)

export const breadcrumbAnatomy = createAnatomy("breadcrumb").parts(
  "link",
  "currentLink",
  "item",
  "list",
  "root",
  "ellipsis",
  "separator",
)

export const blockquoteAnatomy = createAnatomy("blockquote").parts(
  "root",
  "icon",
  "content",
  "caption",
)

export const cardAnatomy = createAnatomy("card").parts(
  "root",
  "header",
  "body",
  "footer",
  "title",
  "description",
)

export const checkboxCardAnatomy = createAnatomy("checkbox-card", [
  "root",
  "control",
  "label",
  "description",
  "addon",
  "indicator",
  "content",
])

export const dataListAnatomy = createAnatomy("data-list").parts(
  "root",
  "item",
  "itemLabel",
  "itemValue",
)
export const datePickerAnatomy =
  arkDatePickerAnatomy.extendWith("indicatorGroup")

export const dialogAnatomy = arkDialogAnatomy.extendWith(
  "header",
  "body",
  "footer",
  "backdrop",
)

export const drawerAnatomy = arkDialogAnatomy.extendWith(
  "header",
  "body",
  "footer",
  "backdrop",
)

export const editableAnatomy = arkEditableAnatomy.extendWith(
  "root",
  "label",
  "area",
  "control",
  "editTrigger",
  "submitTrigger",
  "cancelTrigger",
  "textarea",
)

export const emptyStateAnatomy = createAnatomy("empty-state", [
  "root",
  "content",
  "indicator",
  "title",
  "description",
])

export const fieldAnatomy = arkFieldAnatomy.extendWith("requiredIndicator")

export const fieldsetAnatomy = arkFieldsetAnatomy.extendWith("content")

export const fileUploadAnatomy = arkFileUploadAnatomy.extendWith(
  "itemContent",
  "dropzoneContent",
  "fileText",
)

export const listAnatomy = createAnatomy("list").parts(
  "root",
  "item",
  "indicator",
)

export const menuAnatomy = arkMenuAnatomy.extendWith("itemCommand")

export const nativeSelectAnatomy = createAnatomy("select").parts(
  "root",
  "field",
  "indicator",
)

export const popoverAnatomy = arkPopoverAnatomy.extendWith(
  "header",
  "body",
  "footer",
)

export const radioGroupAnatomy = arkRadioGroupAnatomy.extendWith(
  "itemAddon",
  "itemIndicator",
)

export const radioCardAnatomy = radioGroupAnatomy.extendWith(
  "itemContent",
  "itemDescription",
)

export const ratingGroupAnatomy =
  arkRatingGroupAnatomy.extendWith("itemIndicator")

export const selectAnatomy = arkSelectAnatomy.extendWith("indicatorGroup")

export const comboboxAnatomy = arkComboboxAnatomy.extendWith(
  "indicatorGroup",
  "empty",
)

export const commandAnatomy = createAnatomy("command").parts(
  "root",
  "label",
  "control",
  "indicator",
  "input",
  "clearTrigger",
  "list",
  "itemGroup",
  "itemGroupLabel",
  "item",
  "itemText",
  "itemCommand",
  "empty",
  "loading",
  "separator",
  "footer",
)

export const sliderAnatomy = arkSliderAnatomy.extendWith(
  "markerIndicator",
  "markerLabel",
)

export const statAnatomy = createAnatomy("stat").parts(
  "root",
  "label",
  "helpText",
  "valueText",
  "valueUnit",
  "indicator",
)

export const statusAnatomy = createAnatomy("status").parts("root", "indicator")

export const stepsAnatomy = createAnatomy("steps", [
  "root",
  "list",
  "item",
  "trigger",
  "indicator",
  "separator",
  "content",
  "title",
  "description",
  "nextTrigger",
  "prevTrigger",
  "progress",
])

export const switchAnatomy = arkSwitchAnatomy.extendWith("indicator")

export const tableAnatomy = createAnatomy("table").parts(
  "root",
  "header",
  "body",
  "row",
  "columnHeader",
  "cell",
  "footer",
  "caption",
)

export const toastAnatomy = createAnatomy("toast").parts(
  "root",
  "title",
  "description",
  "indicator",
  "closeTrigger",
  "actionTrigger",
)

export const tabsAnatomy = createAnatomy("tabs").parts(
  "root",
  "trigger",
  "list",
  "content",
  "contentGroup",
  "indicator",
)

export const tagAnatomy = createAnatomy("tag").parts(
  "root",
  "label",
  "closeTrigger",
  "startElement",
  "endElement",
)

export const timelineAnatomy = createAnatomy("timeline").parts(
  "root",
  "item",
  "content",
  "separator",
  "indicator",
  "connector",
  "title",
  "description",
)

export const colorPickerAnatomy =
  arkColorPickerAnatomy.extendWith("channelText")

export const codeBlockAnatomy = createAnatomy("code-block", [
  "root",
  "content",
  "title",
  "header",
  "footer",
  "control",
  "overlay",
  "code",
  "codeText",
  "copyTrigger",
  "copyIndicator",
  "collapseTrigger",
  "collapseIndicator",
  "collapseText",
])

export { treeViewAnatomy } from "@ark-ui/react/tree-view"
export { dateInputAnatomy } from "@ark-ui/react/date-input"
export { avatarAnatomy } from "@ark-ui/react/avatar"
export { checkboxAnatomy } from "@ark-ui/react/checkbox"
export { collapsibleAnatomy } from "@ark-ui/react/collapsible"
export { hoverCardAnatomy } from "@ark-ui/react/hover-card"
export const navigationMenuAnatomy =
  arkNavigationMenuAnatomy.extendWith("triggerIndicator")
export { numberInputAnatomy } from "@ark-ui/react/number-input"
export { pinInputAnatomy } from "@ark-ui/react/pin-input"
export { progressAnatomy } from "@ark-ui/react/progress"
export { qrCodeAnatomy } from "@ark-ui/react/qr-code"
export { scrollAreaAnatomy } from "@ark-ui/react/scroll-area"
export { segmentGroupAnatomy } from "@ark-ui/react/segment-group"
export { tooltipAnatomy } from "@ark-ui/react/tooltip"
export { tagsInputAnatomy } from "@ark-ui/react/tags-input"
export { tourAnatomy } from "@ark-ui/react/tour"
export const splitterAnatomy = arkSplitterAnatomy.extendWith(
  "resizeTriggerSeparator",
  "resizeTriggerIndicator",
)
export { carouselAnatomy } from "@ark-ui/react/carousel"

export const clipboardAnatomy = arkClipboardAnatomy.extendWith("valueText")
export const listboxAnatomy = arkListboxAnatomy
export { marqueeAnatomy } from "@ark-ui/react/marquee"
export { floatingPanelAnatomy } from "@ark-ui/react/floating-panel"
