import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tSlotReducingPlateModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  t: "thickness",
  step: "stepDepth",
  smallhp: "smallHolePitch",
  largehp: "largeHolePitch",
  hole: "holeDiameter",
} as const

export function parseTSlotReducingPlateModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "tslotreducingplate" ||
    tokens[0]?.toLowerCase() !== "tslotreducingplate"
  ) {
    throw new Error("Expected tslotreducingplate without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tslotreducingplate" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for tslotreducingplate`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tslotreducingplate property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tslotreducingplate token "${token}"`)
    }
  }
  return tSlotReducingPlateModelDefinitionSchema.parse(props)
}
