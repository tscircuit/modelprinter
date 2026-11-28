import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackCantileverArmModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  rootw: "rootWidth",
  rooth: "rootHeight",
  tiph: "tipHeight",
  wall: "wallThickness",
  tipstop: "tipStopHeight",
  socketw: "socketWidth",
  socketd: "socketDepth",
  socketh: "socketHeight",
  hole: "holeDiameter",
  pitch: "holePitch",
} as const

export function parseRackCantileverArmModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rackcantileverarm" ||
    tokens[0]?.toLowerCase() !== "rackcantileverarm"
  ) {
    throw new Error("Expected rackcantileverarm without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rackcantileverarm" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rackcantileverarm`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate rackcantileverarm holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackcantileverarm property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackcantileverarm token "${token}"`)
    }
  }
  return rackCantileverArmModelDefinitionSchema.parse(props)
}
