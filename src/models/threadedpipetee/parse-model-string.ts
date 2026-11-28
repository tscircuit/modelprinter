import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { threadedPipeTeeModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  span: "runSpan",
  bodyod: "bodyOuterDiameter",
  bore: "flowBoreDiameter",
} as const

const selectors = {
  threadstandard: "threadStandard",
} as const

export function parseThreadedPipeTeeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "threadedpipetee" ||
    tokens[0]?.toLowerCase() !== "threadedpipetee"
  ) {
    throw new Error("Expected threadedpipetee without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "threadedpipetee" }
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
        throw new Error("Duplicate threadedpipetee ends")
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
        throw new Error(`Duplicate threadedpipetee property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "branchangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate threadedpipetee branchangle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "branchangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate threadedpipetee property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown threadedpipetee token "${token}"`)
    }
  }
  return threadedPipeTeeModelDefinitionSchema.parse(props)
}
