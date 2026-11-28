import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { spiralRingModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  strip: "stripThickness",
  pitch: "axialPitch",
  endtapl: "endTaperLength",
} as const

export function parseSpiralRingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "spiralring" || tokens[0]?.toLowerCase() !== "spiralring") {
    throw new Error("Expected spiralring without an inline value")
  }
  const props: Record<string, unknown> = { fn: "spiralring" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for spiralring`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "freestate") {
      if (Object.hasOwn(props, "freeState")) {
        throw new Error("Duplicate spiralring freestate flag")
      }
      props.freeState = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "turns") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "turns")) {
        throw new Error("Duplicate spiralring turns")
      }
      props.turns = parseGearInteger(tokenArg, "turns")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate spiralring property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown spiralring token "${token}"`)
    }
  }
  return spiralRingModelDefinitionSchema.parse(props)
}
