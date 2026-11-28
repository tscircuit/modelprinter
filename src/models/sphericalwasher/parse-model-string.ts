import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { sphericalWasherModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  pairh: "pairHeight",
  radius: "sphereRadius",
  splitheight: "splitHeight",
} as const

export function parseSphericalWasherModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "sphericalwasher" ||
    tokens[0]?.toLowerCase() !== "sphericalwasher"
  ) {
    throw new Error("Expected sphericalwasher without an inline value")
  }
  const props: Record<string, unknown> = { fn: "sphericalwasher" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for sphericalwasher`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "sphericalseat") {
      if (Object.hasOwn(props, "sphericalSeat")) {
        throw new Error("Duplicate sphericalwasher sphericalseat flag")
      }
      props.sphericalSeat = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "parts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "parts")) {
        throw new Error("Duplicate sphericalwasher parts")
      }
      props.parts = parseGearInteger(tokenArg, "parts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate sphericalwasher property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown sphericalwasher token "${token}"`)
    }
  }
  return sphericalWasherModelDefinitionSchema.parse(props)
}
