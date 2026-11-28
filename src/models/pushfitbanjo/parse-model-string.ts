import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pushFitBanjoModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  threadd: "boltThreadDiameter",
  threadpitch: "threadPitch",
  h: "boltHeight",
  releaseod: "releaseRingDiameter",
  eyeod: "banjoEyeOuterDiameter",
  eyet: "banjoEyeThickness",
} as const

export function parsePushFitBanjoModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pushfitbanjo" ||
    tokens[0]?.toLowerCase() !== "pushfitbanjo"
  ) {
    throw new Error("Expected pushfitbanjo without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pushfitbanjo" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pushfitbanjo`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "sleevedcollet") {
      if (Object.hasOwn(props, "sleevedCollet")) {
        throw new Error("Duplicate pushfitbanjo sleevedcollet flag")
      }
      props.sleevedCollet = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pushfitbanjo property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pushfitbanjo token "${token}"`)
    }
  }
  return pushFitBanjoModelDefinitionSchema.parse(props)
}
