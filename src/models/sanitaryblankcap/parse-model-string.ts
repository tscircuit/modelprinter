import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { sanitaryBlankCapModelDefinitionSchema } from "./schema"

const lengths = {
  flangeod: "flangeOuterDiameter",
  t: "plateThickness",
  seatod: "gasketSeatDiameter",
} as const

export function parseSanitaryBlankCapModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "sanitaryblankcap" ||
    tokens[0]?.toLowerCase() !== "sanitaryblankcap"
  ) {
    throw new Error("Expected sanitaryblankcap without an inline value")
  }
  const props: Record<string, unknown> = { fn: "sanitaryblankcap" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for sanitaryblankcap`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "beveledplate") {
      if (Object.hasOwn(props, "beveledPlate")) {
        throw new Error("Duplicate sanitaryblankcap beveledplate flag")
      }
      props.beveledPlate = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rimangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "rimAngle")) {
        throw new Error("Duplicate sanitaryblankcap rimangle")
      }
      props.rimAngle = parseGearAngle(tokenArg, "rimangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate sanitaryblankcap property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown sanitaryblankcap token "${token}"`)
    }
  }
  return sanitaryBlankCapModelDefinitionSchema.parse(props)
}
