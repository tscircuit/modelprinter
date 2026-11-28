import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { fixtureLocatingSocketModelDefinitionSchema } from "./schema"

const lengths = {
  basew: "baseWidth",
  basel: "baseLength",
  h: "height",
  entry: "entryDiameter",
  socketdepth: "socketDepth",
  hole: "holeDiameter",
  pitch: "holePitch",
} as const

export function parseFixtureLocatingSocketModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "fixturelocatingsocket" ||
    tokens[0]?.toLowerCase() !== "fixturelocatingsocket"
  ) {
    throw new Error("Expected fixturelocatingsocket without an inline value")
  }
  const props: Record<string, unknown> = { fn: "fixturelocatingsocket" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for fixturelocatingsocket`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate fixturelocatingsocket holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "includedangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "includedAngle")) {
        throw new Error("Duplicate fixturelocatingsocket includedangle")
      }
      props.includedAngle = parseGearAngle(tokenArg, "includedangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate fixturelocatingsocket property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown fixturelocatingsocket token "${token}"`)
    }
  }
  return fixtureLocatingSocketModelDefinitionSchema.parse(props)
}
