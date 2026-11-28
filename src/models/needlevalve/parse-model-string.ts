import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { needleValveModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  l: "endToEndLength",
  knobod: "knobOuterDiameter",
  bodyw: "bodyWidth",
  bodyh: "bodyHeight",
  bonnetl: "bonnetProjectionLength",
} as const

const selectors = {
  construction: "bonnetStyle",
  threadstandard: "threadStandard",
  stemaxis: "stemAxisOrientation",
} as const

export function parseNeedleValveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "needlevalve" || tokens[0]?.toLowerCase() !== "needlevalve") {
    throw new Error("Expected needlevalve without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "needlevalve" }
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
        throw new Error("Duplicate needlevalve ends")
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
        throw new Error(`Duplicate needlevalve property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate needlevalve property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown needlevalve token "${token}"`)
    }
  }
  return needleValveModelDefinitionSchema.parse(props)
}
