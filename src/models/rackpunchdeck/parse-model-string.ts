import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackPunchDeckModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  d: "depth",
  t: "sheetThickness",
  h: "overallHeight",
  hole: "punchHoleDiameter",
  pitchx: "holePitchX",
  pitchy: "holePitchY",
  edge: "edgeMargin",
  ribh: "ribHeight",
  ribw: "ribWidth",
  ribpitch: "ribPitch",
  waterfall: "waterfallLip",
} as const

export function parseRackPunchDeckModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rackpunchdeck" ||
    tokens[0]?.toLowerCase() !== "rackpunchdeck"
  ) {
    throw new Error("Expected rackpunchdeck without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rackpunchdeck" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rackpunchdeck`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "ribs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "ribs")) {
        throw new Error("Duplicate rackpunchdeck ribs")
      }
      props.ribs = parseGearInteger(tokenArg, "ribs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackpunchdeck property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackpunchdeck token "${token}"`)
    }
  }
  return rackPunchDeckModelDefinitionSchema.parse(props)
}
