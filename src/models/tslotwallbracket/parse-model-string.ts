import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tSlotWallBracketModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  width: "width",
  d: "depth",
  depth: "depth",
  h: "height",
  height: "height",
  t: "thickness",
  thickness: "thickness",
  hole: "holeDiameter",
  holed: "holeDiameter",
  holediameter: "holeDiameter",
} as const

export function parseTSlotWallBracketModelParams(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "tslotwallbracket" ||
    tokens[0]?.toLowerCase() !== "tslotwallbracket"
  ) {
    throw new Error("Expected tslotwallbracket without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tslotwallbracket" }
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token)
    let property: string
    let parsed: unknown = value
    if (Object.hasOwn(lengths, name)) {
      if (!value) throw new Error(`Token "${name}" requires a length`)
      property = lengths[name as keyof typeof lengths]
    } else if (name === "holes" || name === "holecount") {
      property = "holeCount"
      parsed = parseGearInteger(value, "holeCount")
    } else if (name === "zoffset") {
      if (value !== "") throw new Error("zoffset is a value-free flag")
      property = "zOffset"
      parsed = true
    } else if (name === "hp" || name === "holepitch") {
      property = "holePitch"
      const match = value.match(/^\(([^(),]+),([^(),]+)\)$/)
      if (!match) {
        throw new Error(`${name} requires two parenthesized lengths`)
      }
      parsed = [match[1]!.trim(), match[2]!.trim()]
    } else {
      throw new Error(`Unknown tslotwallbracket token "${token}"`)
    }
    if (Object.hasOwn(props, property)) {
      throw new Error(`Duplicate tslotwallbracket property "${property}"`)
    }
    props[property] = parsed
  }
  return tSlotWallBracketModelDefinitionSchema.parse(props)
}
