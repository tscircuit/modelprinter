import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { spindleCartridgeModelDefinitionSchema } from "./schema"

const lengths = {
  bodyod: "bodyOuterDiameter",
  l: "length",
  flangeod: "flangeOuterDiameter",
  flanget: "flangeThickness",
  rearpilot: "rearPilotDiameter",
  pilotl: "pilotLength",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
  nosed: "noseDiameter",
  nosel: "noseLength",
  axisbore: "axisBoreDiameter",
} as const

export function parseSpindleCartridgeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "spindlecartridge" ||
    tokens[0]?.toLowerCase() !== "spindlecartridge"
  ) {
    throw new Error("Expected spindlecartridge without an inline value")
  }
  const props: Record<string, unknown> = { fn: "spindlecartridge" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for spindlecartridge`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate spindlecartridge holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate spindlecartridge property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown spindlecartridge token "${token}"`)
    }
  }
  return spindleCartridgeModelDefinitionSchema.parse(props)
}
