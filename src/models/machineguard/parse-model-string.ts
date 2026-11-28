import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { machineGuardModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  depth: "depth",
  wall: "wallThickness",
  frontr: "frontRadius",
  tabw: "tabWidth",
  tabt: "tabThickness",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseMachineGuardModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "machineguard" ||
    tokens[0]?.toLowerCase() !== "machineguard"
  ) {
    throw new Error("Expected machineguard without an inline value")
  }
  const props: Record<string, unknown> = { fn: "machineguard" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for machineguard`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "tabs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "tabs")) {
        throw new Error("Duplicate machineguard tabs")
      }
      props.tabs = parseGearInteger(tokenArg, "tabs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate machineguard property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown machineguard token "${token}"`)
    }
  }
  return machineGuardModelDefinitionSchema.parse(props)
}
