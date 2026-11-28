import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pipeViseModelDefinitionSchema } from "./schema"

const lengths = {
  capacity: "pipeCapacity",
  jaww: "jawWidth",
  basew: "baseWidth",
  basel: "baseLength",
  h: "height",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parsePipeViseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "pipevise" || tokens[0]?.toLowerCase() !== "pipevise") {
    throw new Error("Expected pipevise without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pipevise" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pipevise`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate pipevise mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "jawvangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "jawVAngle")) {
        throw new Error("Duplicate pipevise jawvangle")
      }
      props.jawVAngle = parseGearAngle(tokenArg, "jawvangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipevise property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pipevise token "${token}"`)
    }
  }
  return pipeViseModelDefinitionSchema.parse(props)
}
