import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { handrailWallBracketModelDefinitionSchema } from "./schema"

const lengths = {
  railod: "railOuterDiameter",
  saddler: "saddleRadius",
  saddlew: "saddleWidth",
  reach: "wallReach",
  armd: "armDiameter",
  base: "baseDiameter",
  baset: "baseThickness",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
} as const

export function parseHandrailWallBracketModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "handrailwallbracket" ||
    tokens[0]?.toLowerCase() !== "handrailwallbracket"
  ) {
    throw new Error("Expected handrailwallbracket without an inline value")
  }
  const props: Record<string, unknown> = { fn: "handrailwallbracket" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for handrailwallbracket`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate handrailwallbracket holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "saddleangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "saddleAngle")) {
        throw new Error("Duplicate handrailwallbracket saddleangle")
      }
      props.saddleAngle = parseGearAngle(tokenArg, "saddleangle")
    } else if (tokenName === "clock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "clockAngle")) {
        throw new Error("Duplicate handrailwallbracket clock")
      }
      props.clockAngle = parseGearAngle(tokenArg, "clock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate handrailwallbracket property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown handrailwallbracket token "${token}"`)
    }
  }
  return handrailWallBracketModelDefinitionSchema.parse(props)
}
