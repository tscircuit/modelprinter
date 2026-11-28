import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { spindleNoseAdapterModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  t: "thickness",
  pilotd: "pilotDiameter",
  piloth: "pilotHeight",
  bore: "boreDiameter",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
  keyw: "keyWidth",
  keyd: "keyDepth",
  keyr: "keyRadius",
} as const

export function parseSpindleNoseAdapterModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "spindlenoseadapter" ||
    tokens[0]?.toLowerCase() !== "spindlenoseadapter"
  ) {
    throw new Error("Expected spindlenoseadapter without an inline value")
  }
  const props: Record<string, unknown> = { fn: "spindlenoseadapter" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for spindlenoseadapter`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate spindlenoseadapter holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "drivekeys") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "driveKeys")) {
        throw new Error("Duplicate spindlenoseadapter drivekeys")
      }
      props.driveKeys = parseGearInteger(tokenArg, "drivekeys")
    } else if (tokenName === "holeclock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "holeClockAngle")) {
        throw new Error("Duplicate spindlenoseadapter holeclock")
      }
      props.holeClockAngle = parseGearAngle(tokenArg, "holeclock")
    } else if (tokenName === "keyclock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "keyClockAngle")) {
        throw new Error("Duplicate spindlenoseadapter keyclock")
      }
      props.keyClockAngle = parseGearAngle(tokenArg, "keyclock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate spindlenoseadapter property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown spindlenoseadapter token "${token}"`)
    }
  }
  return spindleNoseAdapterModelDefinitionSchema.parse(props)
}
