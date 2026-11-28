import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoistCeilingClevisModelDefinitionSchema } from "./schema"

const lengths = {
  w: "flangeWidth",
  d: "flangeDepth",
  flanget: "flangeThickness",
  h: "overallDropHeight",
  gap: "clevisJawGap",
  cheekt: "cheekThickness",
  pin: "clevisPinDiameter",
  pinz: "pinDropZ",
  hole: "mountHoleDiameter",
  pitchx: "holePitchX",
  pitchy: "holePitchY",
} as const

export function parseHoistCeilingClevisModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hoistceilingclevis" ||
    tokens[0]?.toLowerCase() !== "hoistceilingclevis"
  ) {
    throw new Error("Expected hoistceilingclevis without an inline value")
  }
  const props: Record<string, unknown> = { fn: "hoistceilingclevis" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for hoistceilingclevis`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate hoistceilingclevis holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hoistceilingclevis property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hoistceilingclevis token "${token}"`)
    }
  }
  return hoistCeilingClevisModelDefinitionSchema.parse(props)
}
