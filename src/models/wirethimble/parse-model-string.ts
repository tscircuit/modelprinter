import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { wireThimbleModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  t: "sheetThickness",
  groovew: "grooveWidth",
  groover: "grooveRadius",
  noser: "noseRadius",
  crownr: "crownRadius",
} as const

export function parseWireThimbleModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "wirethimble" || tokens[0]?.toLowerCase() !== "wirethimble") {
    throw new Error("Expected wirethimble without an inline value")
  }
  const props: Record<string, unknown> = { fn: "wirethimble" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for wirethimble`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate wirethimble property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown wirethimble token "${token}"`)
    }
  }
  return wireThimbleModelDefinitionSchema.parse(props)
}
