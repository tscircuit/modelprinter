import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { coilCradleModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  l: "length",
  h: "height",
  railw: "railWidth",
  railh: "railHeight",
  wedget: "wedgeThickness",
  hole: "mountHoleDiameter",
  pitchx: "mountPitchX",
  pitchy: "mountPitchY",
} as const

export function parseCoilCradleModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "coilcradle" || tokens[0]?.toLowerCase() !== "coilcradle") {
    throw new Error("Expected coilcradle without an inline value")
  }
  const props: Record<string, unknown> = { fn: "coilcradle" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for coilcradle`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rails") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rails")) {
        throw new Error("Duplicate coilcradle rails")
      }
      props.rails = parseGearInteger(tokenArg, "rails")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate coilcradle mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "wedgeangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wedgeAngle")) {
        throw new Error("Duplicate coilcradle wedgeangle")
      }
      props.wedgeAngle = parseGearAngle(tokenArg, "wedgeangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate coilcradle property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown coilcradle token "${token}"`)
    }
  }
  return coilCradleModelDefinitionSchema.parse(props)
}
