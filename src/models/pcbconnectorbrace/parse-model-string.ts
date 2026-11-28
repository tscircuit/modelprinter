import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pcbConnectorBraceModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  d: "depth",
  h: "height",
  t: "wallThickness",
  saddleod: "saddleDiameter",
  hole: "mountHoleDiameter",
  hp: "holePitch",
} as const

export function parsePcbConnectorBraceModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pcbconnectorbrace" ||
    tokens[0]?.toLowerCase() !== "pcbconnectorbrace"
  ) {
    throw new Error("Expected pcbconnectorbrace without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pcbconnectorbrace" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pcbconnectorbrace`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate pcbconnectorbrace holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pcbconnectorbrace property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pcbconnectorbrace token "${token}"`)
    }
  }
  return pcbConnectorBraceModelDefinitionSchema.parse(props)
}
