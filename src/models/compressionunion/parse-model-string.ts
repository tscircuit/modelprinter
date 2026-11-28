import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { compressionUnionModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  l: "overallLength",
  nutm: "nutThreadDiameter",
  nutthreadpitch: "nutThreadPitch",
  nutaf: "nutAcrossFlats",
  bore: "throughBoreDiameter",
} as const

export function parseCompressionUnionModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "compressionunion" ||
    tokens[0]?.toLowerCase() !== "compressionunion"
  ) {
    throw new Error("Expected compressionunion without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "compressionunion" }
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
        throw new Error("Duplicate compressionunion ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
      ]
    } else if (tokenName === "seatangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "ferruleSeatConeAngle")) {
        throw new Error("Duplicate compressionunion seatangle")
      }
      props.ferruleSeatConeAngle = parseGearAngle(tokenArg, "seatangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate compressionunion property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown compressionunion token "${token}"`)
    }
  }
  return compressionUnionModelDefinitionSchema.parse(props)
}
