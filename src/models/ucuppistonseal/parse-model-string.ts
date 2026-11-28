import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { uCupPistonSealModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  h: "height",
  groovedepth: "grooveDepth",
  lipt: "lipThickness",
} as const

export function parseUCupPistonSealModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "ucuppistonseal" ||
    tokens[0]?.toLowerCase() !== "ucuppistonseal"
  ) {
    throw new Error("Expected ucuppistonseal without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ucuppistonseal" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ucuppistonseal`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "outwardlip") {
      if (Object.hasOwn(props, "outwardLip")) {
        throw new Error("Duplicate ucuppistonseal outwardlip flag")
      }
      props.outwardLip = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ucuppistonseal property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ucuppistonseal token "${token}"`)
    }
  }
  return uCupPistonSealModelDefinitionSchema.parse(props)
}
