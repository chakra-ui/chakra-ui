import { CodeBlock, createHighlightJsAdapter } from "@chakra-ui/react"
import { render } from "./core/render"

const hljs = {
  highlight: (code: string) => ({ value: code }),
  listLanguages: () => ["yaml"],
  unregisterLanguage: () => {},
}

const hljsAdapter = createHighlightJsAdapter<typeof hljs>({
  load: async () => hljs,
  loadSync: () => hljs,
})

const codeBlock = (code: string) => (
  <CodeBlock.Root code={code} language="yaml">
    <CodeBlock.Content>
      <CodeBlock.Code>
        <CodeBlock.CodeText data-testid="code-text" />
      </CodeBlock.Code>
    </CodeBlock.Content>
  </CodeBlock.Root>
)

const renderCodeBlock = (code: string) => render(codeBlock(code))

describe("CodeBlock code", () => {
  it("keeps the indentation of the first line", () => {
    const { getByTestId } = renderCodeBlock("  name: app\n  version: 1")
    expect(getByTestId("code-text").textContent).toBe(
      "  name: app\n  version: 1",
    )
  })

  it("drops the blank lines around a template literal", () => {
    const { getByTestId } = renderCodeBlock("\n\n    a: 1\n    b: 2\n  ")
    expect(getByTestId("code-text").textContent).toBe("    a: 1\n    b: 2")
  })

  it("drops the surrounding newlines of unindented code", () => {
    const { getByTestId } = renderCodeBlock("\na: 1\nb: 2\n")
    expect(getByTestId("code-text").textContent).toBe("a: 1\nb: 2")
  })

  it("keeps the indentation of the first line with highlight.js", () => {
    const { getByTestId } = render(
      <CodeBlock.AdapterProvider value={hljsAdapter}>
        {codeBlock("  name: app\n  version: 1")}
      </CodeBlock.AdapterProvider>,
    )
    const lines = getByTestId("code-text").querySelectorAll("[data-line]")
    expect(lines[0].textContent).toBe("  name: app")
    expect(lines[1].textContent).toBe("  version: 1")
  })
})
