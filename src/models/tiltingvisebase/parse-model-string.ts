import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tiltingViseBaseModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  l: "length",
  h: "height",
  baset: "baseThickness",
  rockerr: "rockerRadius",
  rockert: "rockerThickness",
  sidegap: "sideGap",
  arcslotw: "arcSlotWidth",
  arcr: "arcSlotRadius",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseTiltingViseBaseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "tiltingvisebase" ||
    tokens[0]?.toLowerCase() !== "tiltingvisebase"
  ) {
    throw new Error("Expected tiltingvisebase without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tiltingvisebase" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for tiltingvisebase`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate tiltingvisebase mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "arcsweep") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "arcSweepAngle")) {
        throw new Error("Duplicate tiltingvisebase arcsweep")
      }
      props.arcSweepAngle = parseGearAngle(tokenArg, "arcsweep")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tiltingvisebase property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tiltingvisebase token "${token}"`)
    }
  }
  return tiltingViseBaseModelDefinitionSchema.parse(props)
}
