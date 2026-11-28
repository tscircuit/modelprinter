import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseBarbDoubleElbowModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  r: "bendCenterRadius",
  barbp: "barbPitch",
  barbod: "barbOuterDiameter",
  bore: "throughBoreDiameter",
} as const

export function parseHoseBarbDoubleElbowModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hosebarbdoubleelbow" ||
    tokens[0]?.toLowerCase() !== "hosebarbdoubleelbow"
  ) {
    throw new Error("Expected hosebarbdoubleelbow without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosebarbdoubleelbow" }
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
        throw new Error("Duplicate hosebarbdoubleelbow ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
      ]
    } else if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate hosebarbdoubleelbow barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "bendAngle")) {
        throw new Error("Duplicate hosebarbdoubleelbow angle")
      }
      props.bendAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosebarbdoubleelbow property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosebarbdoubleelbow token "${token}"`)
    }
  }
  return hoseBarbDoubleElbowModelDefinitionSchema.parse(props)
}
