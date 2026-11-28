import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pullSolenoidModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  l: "length",
  plungerd: "plungerDiameter",
  stroke: "stroke",
  holepitch: "holePitch",
  threadd: "threadDiameter",
  eyebore: "eyeBoreDiameter",
} as const

export function parsePullSolenoidModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pullsolenoid" ||
    tokens[0]?.toLowerCase() !== "pullsolenoid"
  ) {
    throw new Error("Expected pullsolenoid without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pullsolenoid" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pullsolenoid`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "sideholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "sideHoles")) {
        throw new Error("Duplicate pullsolenoid sideholes")
      }
      props.sideHoles = parseGearInteger(tokenArg, "sideholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pullsolenoid property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pullsolenoid token "${token}"`)
    }
  }
  return pullSolenoidModelDefinitionSchema.parse(props)
}
