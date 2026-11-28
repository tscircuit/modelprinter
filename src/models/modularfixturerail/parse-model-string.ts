import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { modularFixtureRailModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  toothpitch: "toothPitch",
  toothdepth: "toothDepth",
  hole: "holeDiameter",
  pitch: "holePitch",
  end: "endMargin",
} as const

export function parseModularFixtureRailModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "modularfixturerail" ||
    tokens[0]?.toLowerCase() !== "modularfixturerail"
  ) {
    throw new Error("Expected modularfixturerail without an inline value")
  }
  const props: Record<string, unknown> = { fn: "modularfixturerail" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for modularfixturerail`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate modularfixturerail holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "toothangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "toothAngle")) {
        throw new Error("Duplicate modularfixturerail toothangle")
      }
      props.toothAngle = parseGearAngle(tokenArg, "toothangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate modularfixturerail property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown modularfixturerail token "${token}"`)
    }
  }
  return modularFixtureRailModelDefinitionSchema.parse(props)
}
