import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { benchDogModelDefinitionSchema } from "./schema"

const lengths = {
  stem: "stemDiameter",
  steml: "stemLength",
  headw: "headWidth",
  headt: "headThickness",
  headh: "headHeight",
  flatdepth: "flatDepth",
} as const

export function parseBenchDogModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "benchdog" || tokens[0]?.toLowerCase() !== "benchdog") {
    throw new Error("Expected benchdog without an inline value")
  }
  const props: Record<string, unknown> = { fn: "benchdog" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for benchdog`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate benchdog property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown benchdog token "${token}"`)
    }
  }
  return benchDogModelDefinitionSchema.parse(props)
}
