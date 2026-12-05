import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { taperedRollerBearingModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  innerdiameter: "innerDiameter",
  od: "outerDiameter",
  outerdiameter: "outerDiameter",
  w: "width",
  width: "width",
} as const

export function parseTaperedRollerBearingModelParams(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "taperedrollerbearing" ||
    tokens[0]?.toLowerCase() !== "taperedrollerbearing"
  ) {
    throw new Error("Expected taperedrollerbearing without an inline value")
  }
  const props: Record<string, unknown> = { fn: "taperedrollerbearing" }
  for (const token of tokens.slice(1)) {
    const [name, value] = parseGearToken(token)
    let property: string
    let parsed: unknown = value
    if (Object.hasOwn(lengths, name)) {
      if (!value) throw new Error(`Token "${name}" requires a length`)
      property = lengths[name as keyof typeof lengths]
    } else if (name === "rows" || name === "rowcount") {
      property = "rows"
      parsed = parseGearInteger(value, "rows")
    } else if (name === "contactangle") {
      property = "contactAngle"
      parsed = parseGearAngle(value, "contactAngle")
    } else if (name === "separable") {
      if (value !== "") throw new Error("separable is a value-free flag")
      property = "separable"
      parsed = true
    } else {
      throw new Error(`Unknown taperedrollerbearing token "${token}"`)
    }
    if (Object.hasOwn(props, property)) {
      throw new Error(`Duplicate taperedrollerbearing property "${property}"`)
    }
    props[property] = parsed
  }
  return taperedRollerBearingModelDefinitionSchema.parse(props)
}
