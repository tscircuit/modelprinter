import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pneumaticFootValveModelDefinitionSchema } from "./schema"

const lengths = {
  portbore: "portBore",
  l: "length",
  w: "width",
  h: "height",
  holepx: "holePitchX",
  holepy: "holePitchY",
  holed: "mountHoleDiameter",
} as const

export function parsePneumaticFootValveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pneumaticfootvalve" ||
    tokens[0]?.toLowerCase() !== "pneumaticfootvalve"
  ) {
    throw new Error("Expected pneumaticfootvalve without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pneumaticfootvalve" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pneumaticfootvalve`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "singlehinged") {
      if (Object.hasOwn(props, "singleHingedPedal")) {
        throw new Error("Duplicate pneumaticfootvalve singlehinged flag")
      }
      props.singleHingedPedal = true
      continue
    }
    if (lower === "rearrow") {
      if (Object.hasOwn(props, "rearPortRow")) {
        throw new Error("Duplicate pneumaticfootvalve rearrow flag")
      }
      props.rearPortRow = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mountHoles")) {
        throw new Error("Duplicate pneumaticfootvalve holes")
      }
      props.mountHoles = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pneumaticfootvalve property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pneumaticfootvalve token "${token}"`)
    }
  }
  return pneumaticFootValveModelDefinitionSchema.parse(props)
}
