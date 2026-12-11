import { createAnatomy } from "@ark-ui/react/anatomy"

// Ark marks its anatomy modules "use client", so importing them makes them
// client references in server components. Build them locally instead.
const arkComboboxAnatomy = createAnatomy("combobox").parts(
  "root",
  "clearTrigger",
  "content",
  "control",
  "input",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "label",
  "list",
  "positioner",
  "trigger",
  "empty",
)
const arkAccordionAnatomy = createAnatomy("accordion").parts(
  "root",
  "item",
  "itemTrigger",
  "itemContent",
  "itemIndicator",
)
const arkClipboardAnatomy = createAnatomy("clipboard").parts(
  "root",
  "control",
  "trigger",
  "indicator",
  "input",
  "label",
)
const arkColorPickerAnatomy = createAnatomy("color-picker").parts(
  "root",
  "label",
  "control",
  "trigger",
  "positioner",
  "content",
  "area",
  "areaThumb",
  "valueText",
  "areaBackground",
  "channelSlider",
  "channelSliderLabel",
  "channelSliderTrack",
  "channelSliderThumb",
  "channelSliderValueText",
  "channelInput",
  "transparencyGrid",
  "swatchGroup",
  "swatchTrigger",
  "swatchIndicator",
  "swatch",
  "eyeDropperTrigger",
  "formatTrigger",
  "formatSelect",
  "view",
)
const arkDatePickerAnatomy = createAnatomy("date-picker").parts(
  "clearTrigger",
  "content",
  "control",
  "input",
  "label",
  "monthSelect",
  "nextTrigger",
  "positioner",
  "presetTrigger",
  "prevTrigger",
  "rangeText",
  "root",
  "table",
  "tableBody",
  "tableCell",
  "tableCellTrigger",
  "tableHead",
  "tableHeader",
  "tableRow",
  "trigger",
  "view",
  "viewControl",
  "viewTrigger",
  "yearSelect",
  "view",
  "valueText",
)
const arkDialogAnatomy = createAnatomy("dialog").parts(
  "trigger",
  "backdrop",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger",
)
const arkEditableAnatomy = createAnatomy("editable").parts(
  "root",
  "area",
  "label",
  "preview",
  "input",
  "editTrigger",
  "submitTrigger",
  "cancelTrigger",
  "control",
)
const arkFieldAnatomy = createAnatomy("field").parts(
  "root",
  "errorText",
  "helperText",
  "input",
  "label",
  "select",
  "textarea",
  "requiredIndicator",
)
const arkFieldsetAnatomy = createAnatomy("fieldset").parts(
  "root",
  "errorText",
  "helperText",
  "legend",
)
const arkFileUploadAnatomy = createAnatomy("file-upload").parts(
  "root",
  "dropzone",
  "item",
  "itemDeleteTrigger",
  "itemGroup",
  "itemName",
  "itemPreview",
  "itemPreviewImage",
  "itemSizeText",
  "label",
  "trigger",
  "clearTrigger",
)
const arkListboxAnatomy = createAnatomy("listbox").parts(
  "label",
  "input",
  "item",
  "itemText",
  "itemIndicator",
  "itemGroup",
  "itemGroupLabel",
  "content",
  "root",
  "valueText",
  "empty",
)
const arkMenuAnatomy = createAnatomy("menu").parts(
  "arrow",
  "arrowTip",
  "content",
  "contextTrigger",
  "indicator",
  "item",
  "itemGroup",
  "itemGroupLabel",
  "itemIndicator",
  "itemText",
  "positioner",
  "separator",
  "trigger",
  "triggerItem",
)
const arkPopoverAnatomy = createAnatomy("popover").parts(
  "arrow",
  "arrowTip",
  "anchor",
  "trigger",
  "indicator",
  "positioner",
  "content",
  "title",
  "description",
  "closeTrigger",
)
const arkRadioGroupAnatomy = createAnatomy("radio-group").parts(
  "root",
  "label",
  "item",
  "itemText",
  "itemControl",
  "indicator",
)
const arkRatingGroupAnatomy = createAnatomy("rating-group").parts(
  "root",
  "label",
  "item",
  "control",
)
const arkSelectAnatomy = createAnatomy("select").parts(
  "label",
  "positioner",
  "trigger",
  "indicator",
  "clearTrigger",
  "item",
  "itemText",
  "itemIndicator",
  "itemGroup",
  "itemGroupLabel",
  "list",
  "content",
  "root",
  "control",
  "valueText",
)
const arkSliderAnatomy = createAnatomy("slider").parts(
  "root",
  "label",
  "thumb",
  "valueText",
  "track",
  "range",
  "control",
  "markerGroup",
  "marker",
  "draggingIndicator",
)
const arkSplitterAnatomy = createAnatomy("splitter").parts(
  "root",
  "panel",
  "resizeTrigger",
  "resizeTriggerIndicator",
)
const arkSwitchAnatomy = createAnatomy("switch").parts(
  "root",
  "label",
  "control",
  "thumb",
)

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

export const editableAnatomy = arkEditableAnatomy.extendWith("textarea")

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

export const treeViewAnatomy = createAnatomy("tree-view").parts(
  "branch",
  "branchContent",
  "branchControl",
  "branchIndentGuide",
  "branchIndicator",
  "branchText",
  "branchTrigger",
  "item",
  "itemIndicator",
  "itemText",
  "label",
  "nodeCheckbox",
  "nodeRenameInput",
  "root",
  "tree",
)
export const dateInputAnatomy = createAnatomy("date-input").parts(
  "root",
  "label",
  "control",
  "segmentGroup",
  "segment",
  "hiddenInput",
)
export const avatarAnatomy = createAnatomy("avatar").parts(
  "root",
  "image",
  "fallback",
)
export const checkboxAnatomy = createAnatomy("checkbox").parts(
  "root",
  "label",
  "control",
  "indicator",
  "group",
)
export const collapsibleAnatomy = createAnatomy("collapsible").parts(
  "root",
  "trigger",
  "content",
  "indicator",
)
export const hoverCardAnatomy = createAnatomy("hover-card").parts(
  "arrow",
  "arrowTip",
  "trigger",
  "positioner",
  "content",
)
export const navigationMenuAnatomy = createAnatomy("navigation-menu").parts(
  "root",
  "viewportPositioner",
  "viewport",
  "trigger",
  "content",
  "list",
  "item",
  "link",
  "indicator",
  "itemIndicator",
  "arrow",
)
export const numberInputAnatomy = createAnatomy("number-input").parts(
  "root",
  "label",
  "input",
  "control",
  "valueText",
  "incrementTrigger",
  "decrementTrigger",
  "scrubber",
)
export const pinInputAnatomy = createAnatomy("pin-input").parts(
  "root",
  "label",
  "input",
  "control",
)
export const progressAnatomy = createAnatomy("progress").parts(
  "root",
  "label",
  "track",
  "range",
  "valueText",
  "view",
  "circle",
  "circleTrack",
  "circleRange",
)
export const qrCodeAnatomy = createAnatomy("qr-code").parts(
  "root",
  "frame",
  "pattern",
  "overlay",
  "downloadTrigger",
)
export const scrollAreaAnatomy = createAnatomy("scroll-area").parts(
  "root",
  "viewport",
  "content",
  "scrollbar",
  "thumb",
  "corner",
)
export const segmentGroupAnatomy = createAnatomy("segment-group").parts(
  "root",
  "label",
  "item",
  "itemText",
  "itemControl",
  "indicator",
)
export const tooltipAnatomy = createAnatomy("tooltip").parts(
  "trigger",
  "arrow",
  "arrowTip",
  "positioner",
  "content",
)
export const tagsInputAnatomy = createAnatomy("tags-input").parts(
  "root",
  "label",
  "control",
  "input",
  "clearTrigger",
  "item",
  "itemPreview",
  "itemInput",
  "itemText",
  "itemDeleteTrigger",
)
export const tourAnatomy = createAnatomy("tour").parts(
  "content",
  "actionTrigger",
  "closeTrigger",
  "progressText",
  "title",
  "description",
  "positioner",
  "arrow",
  "arrowTip",
  "backdrop",
  "spotlight",
  "control",
)
export const splitterAnatomy = arkSplitterAnatomy.extendWith(
  "resizeTriggerSeparator",
  "resizeTriggerIndicator",
)
export const carouselAnatomy = createAnatomy("carousel").parts(
  "root",
  "itemGroup",
  "item",
  "control",
  "nextTrigger",
  "prevTrigger",
  "indicatorGroup",
  "indicator",
  "autoplayTrigger",
  "progressText",
  "progressText",
  "autoplayIndicator",
)

export const clipboardAnatomy = arkClipboardAnatomy.extendWith("valueText")
export const listboxAnatomy = arkListboxAnatomy
export const marqueeAnatomy = createAnatomy("marquee").parts(
  "root",
  "viewport",
  "content",
  "edge",
  "item",
)
export const floatingPanelAnatomy = createAnatomy("floating-panel").parts(
  "trigger",
  "positioner",
  "content",
  "header",
  "body",
  "title",
  "resizeTrigger",
  "dragTrigger",
  "stageTrigger",
  "closeTrigger",
  "control",
)
