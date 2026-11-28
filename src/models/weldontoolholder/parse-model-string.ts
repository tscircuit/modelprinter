import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseWeldonToolholderMetricSize } from "./normalize"
import { weldonToolholderModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  body: "bodyDiameter",
  l: "length",
  bore: "boreDiameter",
  borel: "boreDepth",
  sidez: "sideHoleZ",
} as const

export function parseWeldonToolholderModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "weldontoolholder" ||
    tokens[0]?.toLowerCase() !== "weldontoolholder"
  ) {
    throw new Error("Expected weldontoolholder without an inline value")
  }
  const props: Record<string, unknown> = { fn: "weldontoolholder" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for weldontoolholder`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "sidem") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "sideThreadDiameter")) {
        throw new Error("Duplicate weldontoolholder sidem")
      }
      props.sideThreadDiameter = parseWeldonToolholderMetricSize(tokenArg)
    } else if (tokenName === "sideholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "sideHoles")) {
        throw new Error("Duplicate weldontoolholder sideholes")
      }
      props.sideHoles = parseGearInteger(tokenArg, "sideholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate weldontoolholder property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown weldontoolholder token "${token}"`)
    }
  }
  return weldonToolholderModelDefinitionSchema.parse(props)
}
