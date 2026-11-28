import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cartonFlowTrackModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  wall: "wallThickness",
  rollerd: "rollerDiameter",
  rollerw: "rollerWidth",
  axle: "axleDiameter",
  pitch: "rollerPitch",
  tabw: "tabWidth",
  hole: "holeDiameter",
} as const

export function parseCartonFlowTrackModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "cartonflowtrack" ||
    tokens[0]?.toLowerCase() !== "cartonflowtrack"
  ) {
    throw new Error("Expected cartonflowtrack without an inline value")
  }
  const props: Record<string, unknown> = { fn: "cartonflowtrack" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for cartonflowtrack`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rollers") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rollers")) {
        throw new Error("Duplicate cartonflowtrack rollers")
      }
      props.rollers = parseGearInteger(tokenArg, "rollers")
    } else if (tokenName === "endtabs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "endTabs")) {
        throw new Error("Duplicate cartonflowtrack endtabs")
      }
      props.endTabs = parseGearInteger(tokenArg, "endtabs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate cartonflowtrack property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown cartonflowtrack token "${token}"`)
    }
  }
  return cartonFlowTrackModelDefinitionSchema.parse(props)
}
