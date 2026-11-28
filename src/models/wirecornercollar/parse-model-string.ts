import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { wireCornerCollarModelDefinitionSchema } from "./schema"

const lengths = {
  bottomid: "bottomInnerDiameter",
  topid: "topInnerDiameter",
  h: "height",
  wall: "wallThickness",
  arml: "armLength",
  wired: "wireDiameter",
  armz: "armZ",
} as const

export function parseWireCornerCollarModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "wirecornercollar" ||
    tokens[0]?.toLowerCase() !== "wirecornercollar"
  ) {
    throw new Error("Expected wirecornercollar without an inline value")
  }
  const props: Record<string, unknown> = { fn: "wirecornercollar" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for wirecornercollar`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "arms") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "arms")) {
        throw new Error("Duplicate wirecornercollar arms")
      }
      props.arms = parseGearInteger(tokenArg, "arms")
    } else if (tokenName === "armangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "armAngle")) {
        throw new Error("Duplicate wirecornercollar armangle")
      }
      props.armAngle = parseGearAngle(tokenArg, "armangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate wirecornercollar property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown wirecornercollar token "${token}"`)
    }
  }
  return wireCornerCollarModelDefinitionSchema.parse(props)
}
