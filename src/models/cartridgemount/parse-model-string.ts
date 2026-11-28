import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cartridgeMountModelDefinitionSchema } from "./schema"

const lengths = {
  seatd: "cartridgeSeatDiameter",
  l: "overallLength",
  railw: "railWidth",
  railh: "railHeight",
  railpitch: "railPitch",
  frontt: "frontPlateThickness",
  frontbore: "frontNozzleBore",
  hole: "mountHoleDiameter",
  pitchx: "mountPitchX",
  pitchy: "mountPitchY",
} as const

export function parseCartridgeMountModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "cartridgemount" ||
    tokens[0]?.toLowerCase() !== "cartridgemount"
  ) {
    throw new Error("Expected cartridgemount without an inline value")
  }
  const props: Record<string, unknown> = { fn: "cartridgemount" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for cartridgemount`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rails") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rails")) {
        throw new Error("Duplicate cartridgemount rails")
      }
      props.rails = parseGearInteger(tokenArg, "rails")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate cartridgemount mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate cartridgemount property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown cartridgemount token "${token}"`)
    }
  }
  return cartridgeMountModelDefinitionSchema.parse(props)
}
