import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pushFitTeeModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  span: "runSpan",
  releaseod: "releaseRingOuterDiameter",
  bodyod: "bodyOuterDiameter",
} as const

const selectors = {
  collet: "colletStyle",
} as const

export function parsePushFitTeeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "pushfittee" || tokens[0]?.toLowerCase() !== "pushfittee") {
    throw new Error("Expected pushfittee without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "pushfittee" }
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
        throw new Error("Duplicate pushfittee ends")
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
        throw new Error(`Duplicate pushfittee property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "branchangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate pushfittee branchangle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "branchangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pushfittee property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pushfittee token "${token}"`)
    }
  }
  return pushFitTeeModelDefinitionSchema.parse(props)
}
