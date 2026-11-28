import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { slottedLockNutModelDefinitionSchema } from "./schema"

const lengths = {
  threadd: "threadDiameter",
  af: "acrossFlats",
  h: "height",
  slotw: "slotWidth",
  slotdepth: "slotDepth",
  topid: "topInnerDiameter",
} as const

export function parseSlottedLockNutModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "slottedlocknut" ||
    tokens[0]?.toLowerCase() !== "slottedlocknut"
  ) {
    throw new Error("Expected slottedlocknut without an inline value")
  }
  const props: Record<string, unknown> = { fn: "slottedlocknut" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for slottedlocknut`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "taperedcrown") {
      if (Object.hasOwn(props, "taperedCrown")) {
        throw new Error("Duplicate slottedlocknut taperedcrown flag")
      }
      props.taperedCrown = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "slots") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "slots")) {
        throw new Error("Duplicate slottedlocknut slots")
      }
      props.slots = parseGearInteger(tokenArg, "slots")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate slottedlocknut property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown slottedlocknut token "${token}"`)
    }
  }
  return slottedLockNutModelDefinitionSchema.parse(props)
}
