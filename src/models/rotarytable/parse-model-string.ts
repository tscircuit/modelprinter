import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rotaryTableModelDefinitionSchema } from "./schema"

const lengths = {
  d: "tableDiameter",
  h: "height",
  tablet: "tableThickness",
  slotw: "slotWidth",
  slotrstart: "slotRadiusStart",
  slotrend: "slotRadiusEnd",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
  basew: "baseWidth",
  basel: "baseLength",
} as const

export function parseRotaryTableModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "rotarytable" || tokens[0]?.toLowerCase() !== "rotarytable") {
    throw new Error("Expected rotarytable without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rotarytable" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rotarytable`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "radialslots") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "radialSlots")) {
        throw new Error("Duplicate rotarytable radialslots")
      }
      props.radialSlots = parseGearInteger(tokenArg, "radialslots")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate rotarytable mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rotarytable property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rotarytable token "${token}"`)
    }
  }
  return rotaryTableModelDefinitionSchema.parse(props)
}
