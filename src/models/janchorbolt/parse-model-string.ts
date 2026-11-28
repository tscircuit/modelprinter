import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { jAnchorBoltModelDefinitionSchema } from "./schema"

const lengths = {
  rodd: "rodDiameter",
  l: "straightLength",
  threadl: "threadLength",
  hookr: "hookCenterRadius",
} as const

export function parseJAnchorBoltModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "janchorbolt" || tokens[0]?.toLowerCase() !== "janchorbolt") {
    throw new Error("Expected janchorbolt without an inline value")
  }
  const props: Record<string, unknown> = { fn: "janchorbolt" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for janchorbolt`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "flattip") {
      if (Object.hasOwn(props, "flatTip")) {
        throw new Error("Duplicate janchorbolt flattip flag")
      }
      props.flatTip = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hookangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "hookAngle")) {
        throw new Error("Duplicate janchorbolt hookangle")
      }
      props.hookAngle = parseGearAngle(tokenArg, "hookangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate janchorbolt property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown janchorbolt token "${token}"`)
    }
  }
  return jAnchorBoltModelDefinitionSchema.parse(props)
}
