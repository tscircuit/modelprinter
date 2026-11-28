import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pushFitCrossModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  span: "armSpan",
  releaseod: "releaseRingDiameter",
  bodyod: "bodyOuterDiameter",
} as const

export function parsePushFitCrossModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pushfitcross" ||
    tokens[0]?.toLowerCase() !== "pushfitcross"
  ) {
    throw new Error("Expected pushfitcross without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pushfitcross" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pushfitcross`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "sleevedcollet") {
      if (Object.hasOwn(props, "sleevedCollet")) {
        throw new Error("Duplicate pushfitcross sleevedcollet flag")
      }
      props.sleevedCollet = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate pushfitcross angle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pushfitcross property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pushfitcross token "${token}"`)
    }
  }
  return pushFitCrossModelDefinitionSchema.parse(props)
}
