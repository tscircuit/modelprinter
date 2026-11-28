import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseBarbElbowModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  npt: "nominalPipeSize",
  r: "bendCenterRadius",
  barbp: "barbPitch",
  barbod: "barbOuterDiameter",
  hexaf: "hexAcrossFlats",
  bore: "throughBoreDiameter",
} as const

const selectors = {
  threadstandard: "threadStandard",
} as const

export function parseHoseBarbElbowModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hosebarbelbow" ||
    tokens[0]?.toLowerCase() !== "hosebarbelbow"
  ) {
    throw new Error("Expected hosebarbelbow without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosebarbelbow" }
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
        throw new Error("Duplicate hosebarbelbow ends")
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
        throw new Error(`Duplicate hosebarbelbow property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate hosebarbelbow barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "bendAngle")) {
        throw new Error("Duplicate hosebarbelbow angle")
      }
      props.bendAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosebarbelbow property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosebarbelbow token "${token}"`)
    }
  }
  return hoseBarbElbowModelDefinitionSchema.parse(props)
}
