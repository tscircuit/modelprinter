import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { shieldAnchorModelDefinitionSchema } from "./schema"

const lengths = {
  threadd: "threadDiameter",
  od: "outerDiameter",
  l: "overallLength",
  wall: "shellWall",
  threaddepth: "threadDepth",
  coneod: "coneOuterDiameter",
  conel: "coneLength",
} as const

export function parseShieldAnchorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "shieldanchor" ||
    tokens[0]?.toLowerCase() !== "shieldanchor"
  ) {
    throw new Error("Expected shieldanchor without an inline value")
  }
  const props: Record<string, unknown> = { fn: "shieldanchor" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for shieldanchor`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "unset") {
      if (Object.hasOwn(props, "unset")) {
        throw new Error("Duplicate shieldanchor unset flag")
      }
      props.unset = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "segments") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "segments")) {
        throw new Error("Duplicate shieldanchor segments")
      }
      props.segments = parseGearInteger(tokenArg, "segments")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shieldanchor property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shieldanchor token "${token}"`)
    }
  }
  return shieldAnchorModelDefinitionSchema.parse(props)
}
