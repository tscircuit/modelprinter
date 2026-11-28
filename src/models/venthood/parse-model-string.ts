import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ventHoodModelDefinitionSchema } from "./schema"

const lengths = {
  facew: "faceWidth",
  faceh: "faceHeight",
  depth: "hoodDepth",
  wall: "wallThickness",
  neckod: "neckOuterDiameter",
  neckl: "neckLength",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseVentHoodModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "venthood" || tokens[0]?.toLowerCase() !== "venthood") {
    throw new Error("Expected venthood without an inline value")
  }
  const props: Record<string, unknown> = { fn: "venthood" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for venthood`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate venthood mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "roofangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "roofAngle")) {
        throw new Error("Duplicate venthood roofangle")
      }
      props.roofAngle = parseGearAngle(tokenArg, "roofangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate venthood property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown venthood token "${token}"`)
    }
  }
  return ventHoodModelDefinitionSchema.parse(props)
}
