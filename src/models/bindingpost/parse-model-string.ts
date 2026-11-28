import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { bindingPostModelDefinitionSchema } from "./schema"

const lengths = {
  od: "capOuterDiameter",
  h: "abovePanelHeight",
  shaft: "shaftDiameter",
  crosshole: "crossWireHole",
  studd: "panelStudDiameter",
  insulatorod: "insulatorDiameter",
} as const

export function parseBindingPostModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "bindingpost" || tokens[0]?.toLowerCase() !== "bindingpost") {
    throw new Error("Expected bindingpost without an inline value")
  }
  const props: Record<string, unknown> = { fn: "bindingpost" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for bindingpost`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "panelmount") {
      if (Object.hasOwn(props, "panelMount")) {
        throw new Error("Duplicate bindingpost panelmount flag")
      }
      props.panelMount = true
      continue
    }
    if (lower === "knurledcap") {
      if (Object.hasOwn(props, "knurledCap")) {
        throw new Error("Duplicate bindingpost knurledcap flag")
      }
      props.knurledCap = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate bindingpost property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown bindingpost token "${token}"`)
    }
  }
  return bindingPostModelDefinitionSchema.parse(props)
}
