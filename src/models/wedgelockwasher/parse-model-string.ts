import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { wedgeLockWasherModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  pairh: "pairHeight",
  camrise: "camRise",
  serrationdepth: "serrationDepth",
} as const

export function parseWedgeLockWasherModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "wedgelockwasher" ||
    tokens[0]?.toLowerCase() !== "wedgelockwasher"
  ) {
    throw new Error("Expected wedgelockwasher without an inline value")
  }
  const props: Record<string, unknown> = { fn: "wedgelockwasher" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for wedgelockwasher`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "parts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "parts")) {
        throw new Error("Duplicate wedgelockwasher parts")
      }
      props.parts = parseGearInteger(tokenArg, "parts")
    } else if (tokenName === "cams") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "cams")) {
        throw new Error("Duplicate wedgelockwasher cams")
      }
      props.cams = parseGearInteger(tokenArg, "cams")
    } else if (tokenName === "serrations") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "serrations")) {
        throw new Error("Duplicate wedgelockwasher serrations")
      }
      props.serrations = parseGearInteger(tokenArg, "serrations")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate wedgelockwasher property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown wedgelockwasher token "${token}"`)
    }
  }
  return wedgeLockWasherModelDefinitionSchema.parse(props)
}
