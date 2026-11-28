import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { frictionDiscBrakeModelDefinitionSchema } from "./schema"

const lengths = {
  discd: "discDiameter",
  thickness: "thickness",
  caliperw: "caliperWidth",
  holepitch: "holePitch",
  holed: "holeDiameter",
  rotorpcd: "rotorBoltPcd",
} as const

export function parseFrictionDiscBrakeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "frictiondiscbrake" ||
    tokens[0]?.toLowerCase() !== "frictiondiscbrake"
  ) {
    throw new Error("Expected frictiondiscbrake without an inline value")
  }
  const props: Record<string, unknown> = { fn: "frictiondiscbrake" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for frictiondiscbrake`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "calipermount") {
      if (Object.hasOwn(props, "caliperMount")) {
        throw new Error("Duplicate frictiondiscbrake calipermount flag")
      }
      props.caliperMount = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rotorholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rotorHoles")) {
        throw new Error("Duplicate frictiondiscbrake rotorholes")
      }
      props.rotorHoles = parseGearInteger(tokenArg, "rotorholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate frictiondiscbrake property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown frictiondiscbrake token "${token}"`)
    }
  }
  return frictionDiscBrakeModelDefinitionSchema.parse(props)
}
