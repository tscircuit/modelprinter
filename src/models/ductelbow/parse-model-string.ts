import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductElbowModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  rcenter: "centerlineRadius",
  wall: "wallThickness",
  seamh: "seamHeight",
  seamw: "seamWidth",
  crimpl: "crimpLength",
  crimpod: "crimpOuterDiameter",
} as const

export function parseDuctElbowModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ductelbow" || tokens[0]?.toLowerCase() !== "ductelbow") {
    throw new Error("Expected ductelbow without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductelbow" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductelbow`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "segments") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "segments")) {
        throw new Error("Duplicate ductelbow segments")
      }
      props.segments = parseGearInteger(tokenArg, "segments")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "bendAngle")) {
        throw new Error("Duplicate ductelbow angle")
      }
      props.bendAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductelbow property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductelbow token "${token}"`)
    }
  }
  return ductElbowModelDefinitionSchema.parse(props)
}
