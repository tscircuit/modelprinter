import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseDiamondLocatingPinMetricSize } from "./normalize"
import { diamondLocatingPinModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  h: "overallHeight",
  tipod: "tipOuterDiameter",
  tipl: "tipLength",
  flataf: "flatAcrossFlats",
  threadl: "threadLength",
  shoulder: "shoulderDiameter",
} as const

export function parseDiamondLocatingPinModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "diamondlocatingpin" ||
    tokens[0]?.toLowerCase() !== "diamondlocatingpin"
  ) {
    throw new Error("Expected diamondlocatingpin without an inline value")
  }
  const props: Record<string, unknown> = { fn: "diamondlocatingpin" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for diamondlocatingpin`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "threadDiameter")) {
        throw new Error("Duplicate diamondlocatingpin m")
      }
      props.threadDiameter = parseDiamondLocatingPinMetricSize(tokenArg)
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate diamondlocatingpin property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown diamondlocatingpin token "${token}"`)
    }
  }
  return diamondLocatingPinModelDefinitionSchema.parse(props)
}
