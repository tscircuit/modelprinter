import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { threadedPipeElbowModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  bodyod: "bodyOuterDiameter",
  center: "centerToEndLength",
  bore: "flowBoreDiameter",
} as const

const selectors = {
  profile: "exteriorProfile",
  threadstandard: "threadStandard",
} as const

export function parseThreadedPipeElbowModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "threadedpipeelbow" ||
    tokens[0]?.toLowerCase() !== "threadedpipeelbow"
  ) {
    throw new Error("Expected threadedpipeelbow without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "threadedpipeelbow" }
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
        throw new Error("Duplicate threadedpipeelbow ends")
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
        throw new Error(`Duplicate threadedpipeelbow property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "bendAngle")) {
        throw new Error("Duplicate threadedpipeelbow angle")
      }
      props.bendAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate threadedpipeelbow property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown threadedpipeelbow token "${token}"`)
    }
  }
  return threadedPipeElbowModelDefinitionSchema.parse(props)
}
