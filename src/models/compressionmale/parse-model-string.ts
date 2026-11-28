import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { compressionMaleModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  npt: "nominalPipeSize",
  l: "overallLength",
  nutm: "nutThreadDiameter",
  nutthreadpitch: "nutThreadPitch",
  nutaf: "nutAcrossFlats",
  hexaf: "bodyHexAcrossFlats",
} as const

const selectors = {
  threadstandard: "threadStandard",
} as const

export function parseCompressionMaleModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "compressionmale" ||
    tokens[0]?.toLowerCase() !== "compressionmale"
  ) {
    throw new Error("Expected compressionmale without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "compressionmale" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "ends") {
      const tupleMatch = tokenArg.match(/^\(([^(),]+),([^(),]+)\)$/)
      if (!tupleMatch?.[1] || !tupleMatch[2]) {
        throw new Error(
          `Token "ends" requires two parenthesized selectors in "${token}"`,
        )
      }
      if (Object.hasOwn(props, "ends")) {
        throw new Error("Duplicate compressionmale ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
      ]
    } else if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate compressionmale property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "seatangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "ferruleSeatConeAngle")) {
        throw new Error("Duplicate compressionmale seatangle")
      }
      props.ferruleSeatConeAngle = parseGearAngle(tokenArg, "seatangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate compressionmale property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown compressionmale token "${token}"`)
    }
  }
  return compressionMaleModelDefinitionSchema.parse(props)
}
