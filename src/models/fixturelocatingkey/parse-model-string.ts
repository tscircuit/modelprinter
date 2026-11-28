import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { fixtureLocatingKeyModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  steph: "stepHeight",
  stepw: "stepWidth",
  hole: "holeDiameter",
  pitch: "holePitch",
  counterbore: "counterboreDiameter",
  counterdepth: "counterboreDepth",
} as const

export function parseFixtureLocatingKeyModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "fixturelocatingkey" ||
    tokens[0]?.toLowerCase() !== "fixturelocatingkey"
  ) {
    throw new Error("Expected fixturelocatingkey without an inline value")
  }
  const props: Record<string, unknown> = { fn: "fixturelocatingkey" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for fixturelocatingkey`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate fixturelocatingkey holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate fixturelocatingkey property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown fixturelocatingkey token "${token}"`)
    }
  }
  return fixtureLocatingKeyModelDefinitionSchema.parse(props)
}
