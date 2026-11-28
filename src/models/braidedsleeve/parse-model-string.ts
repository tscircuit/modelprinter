import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { braidedSleeveModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  id: "innerDiameter",
  l: "length",
  wire: "wireDiameter",
} as const

export function parseBraidedSleeveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "braidedsleeve" ||
    tokens[0]?.toLowerCase() !== "braidedsleeve"
  ) {
    throw new Error("Expected braidedsleeve without an inline value")
  }
  const props: Record<string, unknown> = { fn: "braidedsleeve" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for braidedsleeve`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "strands") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "strands")) {
        throw new Error("Duplicate braidedsleeve strands")
      }
      props.strands = parseGearInteger(tokenArg, "strands")
    } else if (tokenName === "braidangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "braidAngle")) {
        throw new Error("Duplicate braidedsleeve braidangle")
      }
      props.braidAngle = parseGearAngle(tokenArg, "braidangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate braidedsleeve property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown braidedsleeve token "${token}"`)
    }
  }
  return braidedSleeveModelDefinitionSchema.parse(props)
}
