import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseBarbReducerModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "primaryHoseInnerDiameter",
  otherhoseid: "reducedHoseInnerDiameter",
  l: "overallLength",
  barbp: "barbPitch",
  barbod: "primaryBarbOuterDiameter",
  otherbarbod: "reducedBarbOuterDiameter",
  bore: "throughBoreDiameter",
} as const

export function parseHoseBarbReducerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hosebarbreducer" ||
    tokens[0]?.toLowerCase() !== "hosebarbreducer"
  ) {
    throw new Error("Expected hosebarbreducer without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosebarbreducer" }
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
        throw new Error("Duplicate hosebarbreducer ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
      ]
    } else if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate hosebarbreducer barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosebarbreducer property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosebarbreducer token "${token}"`)
    }
  }
  return hoseBarbReducerModelDefinitionSchema.parse(props)
}
