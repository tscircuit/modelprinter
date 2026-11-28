import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { serratedGratingModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "bearingBarHeight",
  bart: "bearingBarThickness",
  pitch: "bearingBarPitch",
  crosst: "crossBarThickness",
  crosspitch: "crossBarPitch",
  toothh: "toothDepth",
  toothpitch: "toothPitch",
  crossh: "crossBarHeight",
} as const

export function parseSerratedGratingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "serratedgrating" ||
    tokens[0]?.toLowerCase() !== "serratedgrating"
  ) {
    throw new Error("Expected serratedgrating without an inline value")
  }
  const props: Record<string, unknown> = { fn: "serratedgrating" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for serratedgrating`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate serratedgrating property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown serratedgrating token "${token}"`)
    }
  }
  return serratedGratingModelDefinitionSchema.parse(props)
}
