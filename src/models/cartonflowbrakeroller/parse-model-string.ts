import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cartonFlowBrakeRollerModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  w: "faceWidth",
  wall: "shellWall",
  axle: "axleDiameter",
  shoeod: "shoeOuterDiameter",
  shoeh: "shoeAxialWidth",
  pivot: "shoePivotDiameter",
  endcaps: "endCapThickness",
} as const

export function parseCartonFlowBrakeRollerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "cartonflowbrakeroller" ||
    tokens[0]?.toLowerCase() !== "cartonflowbrakeroller"
  ) {
    throw new Error("Expected cartonflowbrakeroller without an inline value")
  }
  const props: Record<string, unknown> = { fn: "cartonflowbrakeroller" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for cartonflowbrakeroller`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "shoes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "shoes")) {
        throw new Error("Duplicate cartonflowbrakeroller shoes")
      }
      props.shoes = parseGearInteger(tokenArg, "shoes")
    } else if (tokenName === "shoearc") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "shoeArcAngle")) {
        throw new Error("Duplicate cartonflowbrakeroller shoearc")
      }
      props.shoeArcAngle = parseGearAngle(tokenArg, "shoearc")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate cartonflowbrakeroller property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown cartonflowbrakeroller token "${token}"`)
    }
  }
  return cartonFlowBrakeRollerModelDefinitionSchema.parse(props)
}
