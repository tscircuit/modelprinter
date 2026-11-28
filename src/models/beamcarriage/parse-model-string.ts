import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { beamCarriageModelDefinitionSchema } from "./schema"

const lengths = {
  beamw: "beamFlangeWidth",
  beamt: "beamFlangeThickness",
  w: "carriageWidth",
  h: "carriageHeight",
  wheeld: "wheelDiameter",
  wheelw: "wheelWidth",
  axle: "axleDiameter",
  wheelpitch: "wheelPitch",
  eye: "loadEyeDiameter",
} as const

export function parseBeamCarriageModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "beamcarriage" ||
    tokens[0]?.toLowerCase() !== "beamcarriage"
  ) {
    throw new Error("Expected beamcarriage without an inline value")
  }
  const props: Record<string, unknown> = { fn: "beamcarriage" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for beamcarriage`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "wheels") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "wheels")) {
        throw new Error("Duplicate beamcarriage wheels")
      }
      props.wheels = parseGearInteger(tokenArg, "wheels")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate beamcarriage property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown beamcarriage token "${token}"`)
    }
  }
  return beamCarriageModelDefinitionSchema.parse(props)
}
