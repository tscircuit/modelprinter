import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseWedgeClampMetricSize } from "./normalize"
import { wedgeClampModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  travel: "jawTravel",
  jaww: "jawWidth",
  jawh: "jawHeight",
  hole: "holeDiameter",
  pitch: "mountPitch",
} as const

export function parseWedgeClampModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "wedgeclamp" || tokens[0]?.toLowerCase() !== "wedgeclamp") {
    throw new Error("Expected wedgeclamp without an inline value")
  }
  const props: Record<string, unknown> = { fn: "wedgeclamp" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for wedgeclamp`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "drivem") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "driveThreadDiameter")) {
        throw new Error("Duplicate wedgeclamp drivem")
      }
      props.driveThreadDiameter = parseWedgeClampMetricSize(tokenArg)
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate wedgeclamp mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "wedgeangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wedgeAngle")) {
        throw new Error("Duplicate wedgeclamp wedgeangle")
      }
      props.wedgeAngle = parseGearAngle(tokenArg, "wedgeangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate wedgeclamp property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown wedgeclamp token "${token}"`)
    }
  }
  return wedgeClampModelDefinitionSchema.parse(props)
}
