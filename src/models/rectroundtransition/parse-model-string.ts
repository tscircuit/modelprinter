import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rectRoundTransitionModelDefinitionSchema } from "./schema"

const lengths = {
  inw: "inletWidth",
  inh: "inletHeight",
  outod: "outletOuterDiameter",
  l: "length",
  wall: "wallThickness",
  offsetx: "offsetX",
  offsety: "offsetY",
  flange: "flangeWidth",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseRectRoundTransitionModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rectroundtransition" ||
    tokens[0]?.toLowerCase() !== "rectroundtransition"
  ) {
    throw new Error("Expected rectroundtransition without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rectroundtransition" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rectroundtransition`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate rectroundtransition holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rectroundtransition property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rectroundtransition token "${token}"`)
    }
  }
  return rectRoundTransitionModelDefinitionSchema.parse(props)
}
