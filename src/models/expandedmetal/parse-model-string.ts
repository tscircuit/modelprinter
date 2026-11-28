import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { expandedMetalModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  t: "sheetThickness",
  longdiag: "longDiagonal",
  shortdiag: "shortDiagonal",
  strandw: "strandWidth",
  raised: "raisedOffset",
} as const

export function parseExpandedMetalModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "expandedmetal" ||
    tokens[0]?.toLowerCase() !== "expandedmetal"
  ) {
    throw new Error("Expected expandedmetal without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "expandedmetal" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for expandedmetal`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate expandedmetal property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown expandedmetal token "${token}"`)
    }
  }
  return expandedMetalModelDefinitionSchema.parse(props)
}
