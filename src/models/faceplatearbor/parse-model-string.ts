import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { faceplateArborModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  plate: "plateDiameter",
  platet: "plateThickness",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
} as const

export function parseFaceplateArborModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "faceplatearbor" ||
    tokens[0]?.toLowerCase() !== "faceplatearbor"
  ) {
    throw new Error("Expected faceplatearbor without an inline value")
  }
  const props: Record<string, unknown> = { fn: "faceplatearbor" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for faceplatearbor`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate faceplatearbor holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "clock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "clockAngle")) {
        throw new Error("Duplicate faceplatearbor clock")
      }
      props.clockAngle = parseGearAngle(tokenArg, "clock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate faceplatearbor property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown faceplatearbor token "${token}"`)
    }
  }
  return faceplateArborModelDefinitionSchema.parse(props)
}
