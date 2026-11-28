import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseBarbTeeModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  span: "runEndToEndSpan",
  barbp: "barbPitch",
  barbod: "barbOuterDiameter",
  bore: "throughBoreDiameter",
} as const

export function parseHoseBarbTeeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "hosebarbtee" || tokens[0]?.toLowerCase() !== "hosebarbtee") {
    throw new Error("Expected hosebarbtee without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosebarbtee" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "ends") {
      const tupleMatch = tokenArg.match(/^\(([^(),]+),([^(),]+),([^(),]+)\)$/)
      if (!tupleMatch?.[1] || !tupleMatch[2] || !tupleMatch[3]) {
        throw new Error(
          `Token "ends" requires three parenthesized selectors in "${token}"`,
        )
      }
      if (Object.hasOwn(props, "ends")) {
        throw new Error("Duplicate hosebarbtee ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
        tupleMatch[3].trim().toLowerCase(),
      ]
    } else if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate hosebarbtee barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName === "branchangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate hosebarbtee branchangle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "branchangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosebarbtee property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosebarbtee token "${token}"`)
    }
  }
  return hoseBarbTeeModelDefinitionSchema.parse(props)
}
