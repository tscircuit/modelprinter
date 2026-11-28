import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseBarbWyeModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  span: "overallAxialSpan",
  barbp: "barbPitch",
  barbod: "barbOuterDiameter",
  bore: "throughBoreDiameter",
} as const

const selectors = {
  topology: "wyeTopology",
} as const

export function parseHoseBarbWyeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "hosebarbwye" || tokens[0]?.toLowerCase() !== "hosebarbwye") {
    throw new Error("Expected hosebarbwye without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosebarbwye" }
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
        throw new Error("Duplicate hosebarbwye ends")
      }
      props.ends = [
        tupleMatch[1].trim().toLowerCase(),
        tupleMatch[2].trim().toLowerCase(),
        tupleMatch[3].trim().toLowerCase(),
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
        throw new Error(`Duplicate hosebarbwye property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate hosebarbwye barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "includedBranchAngle")) {
        throw new Error("Duplicate hosebarbwye angle")
      }
      props.includedBranchAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosebarbwye property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosebarbwye token "${token}"`)
    }
  }
  return hoseBarbWyeModelDefinitionSchema.parse(props)
}
