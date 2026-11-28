import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { barStockDividerModelDefinitionSchema } from "./schema"

const lengths = {
  l: "railLength",
  h: "loopHeight",
  loopw: "loopWidth",
  pitch: "loopPitch",
  wired: "wireDiameter",
  hookdepth: "hookDepth",
  hookthroat: "hookThroat",
  hookw: "hookWidth",
} as const

export function parseBarStockDividerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "barstockdivider" ||
    tokens[0]?.toLowerCase() !== "barstockdivider"
  ) {
    throw new Error("Expected barstockdivider without an inline value")
  }
  const props: Record<string, unknown> = { fn: "barstockdivider" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for barstockdivider`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "loops") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "loops")) {
        throw new Error("Duplicate barstockdivider loops")
      }
      props.loops = parseGearInteger(tokenArg, "loops")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate barstockdivider property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown barstockdivider token "${token}"`)
    }
  }
  return barStockDividerModelDefinitionSchema.parse(props)
}
