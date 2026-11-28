import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { clampBridgeModelDefinitionSchema } from "./schema"

const lengths = {
  span: "span",
  w: "width",
  h: "height",
  webt: "webThickness",
  footl: "footLength",
  footh: "footHeight",
  bore: "boreDiameter",
  borepos: "borePosition",
} as const

export function parseClampBridgeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "clampbridge" || tokens[0]?.toLowerCase() !== "clampbridge") {
    throw new Error("Expected clampbridge without an inline value")
  }
  const props: Record<string, unknown> = { fn: "clampbridge" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for clampbridge`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate clampbridge property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown clampbridge token "${token}"`)
    }
  }
  return clampBridgeModelDefinitionSchema.parse(props)
}
