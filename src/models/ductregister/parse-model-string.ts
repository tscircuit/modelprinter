import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductRegisterModelDefinitionSchema } from "./schema"

const lengths = {
  facew: "faceWidth",
  faceh: "faceHeight",
  neckw: "neckWidth",
  neckh: "neckHeight",
  depth: "depth",
  framet: "frameThickness",
  bladew: "bladeWidth",
  bladet: "bladeThickness",
  pitch: "bladePitch",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseDuctRegisterModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "ductregister" ||
    tokens[0]?.toLowerCase() !== "ductregister"
  ) {
    throw new Error("Expected ductregister without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductregister" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductregister`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "blades") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "blades")) {
        throw new Error("Duplicate ductregister blades")
      }
      props.blades = parseGearInteger(tokenArg, "blades")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate ductregister mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "bladeAngle")) {
        throw new Error("Duplicate ductregister angle")
      }
      props.bladeAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductregister property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductregister token "${token}"`)
    }
  }
  return ductRegisterModelDefinitionSchema.parse(props)
}
