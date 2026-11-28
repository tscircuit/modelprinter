import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { foldedFinHeatsinkModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  l: "length",
  base: "baseThickness",
  h: "height",
  fint: "finThickness",
  p: "foldPitch",
  hole: "holeDiameter",
  hp: "holePitch",
  finl: "finLength",
} as const

export function parseFoldedFinHeatsinkModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "foldedfinheatsink" ||
    tokens[0]?.toLowerCase() !== "foldedfinheatsink"
  ) {
    throw new Error("Expected foldedfinheatsink without an inline value")
  }
  const props: Record<string, unknown> = { fn: "foldedfinheatsink" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for foldedfinheatsink`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "folds") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "folds")) {
        throw new Error("Duplicate foldedfinheatsink folds")
      }
      props.folds = parseGearInteger(tokenArg, "folds")
    } else if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate foldedfinheatsink holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate foldedfinheatsink property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown foldedfinheatsink token "${token}"`)
    }
  }
  return foldedFinHeatsinkModelDefinitionSchema.parse(props)
}
