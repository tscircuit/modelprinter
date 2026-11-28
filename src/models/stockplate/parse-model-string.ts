import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { stockPlateModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  t: "thickness",
  edger: "edgeRadius",
} as const

export function parseStockPlateModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "stockplate" || tokens[0]?.toLowerCase() !== "stockplate") {
    throw new Error("Expected stockplate without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "stockplate" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for stockplate`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate stockplate property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown stockplate token "${token}"`)
    }
  }
  return stockPlateModelDefinitionSchema.parse(props)
}
