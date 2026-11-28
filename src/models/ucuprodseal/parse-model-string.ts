import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { uCupRodSealModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  h: "height",
  groovedepth: "grooveDepth",
  lipt: "lipThickness",
} as const

export function parseUCupRodSealModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ucuprodseal" || tokens[0]?.toLowerCase() !== "ucuprodseal") {
    throw new Error("Expected ucuprodseal without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ucuprodseal" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ucuprodseal`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "inwardlip") {
      if (Object.hasOwn(props, "inwardLip")) {
        throw new Error("Duplicate ucuprodseal inwardlip flag")
      }
      props.inwardLip = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ucuprodseal property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ucuprodseal token "${token}"`)
    }
  }
  return uCupRodSealModelDefinitionSchema.parse(props)
}
