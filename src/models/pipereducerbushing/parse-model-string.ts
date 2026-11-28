import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pipeReducerBushingModelDefinitionSchema } from "./schema"

const lengths = {
  outernpt: "outerNominalPipeSize",
  innernpt: "innerNominalPipeSize",
  hexaf: "hexAcrossFlats",
  h: "overallHeight",
} as const

const selectors = {
  outerend: "outerEndGender",
  innerend: "innerEndGender",
  profile: "bodyProfile",
  threadstandard: "threadStandard",
} as const

export function parsePipeReducerBushingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pipereducerbushing" ||
    tokens[0]?.toLowerCase() !== "pipereducerbushing"
  ) {
    throw new Error("Expected pipereducerbushing without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "pipereducerbushing" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipereducerbushing property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipereducerbushing property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pipereducerbushing token "${token}"`)
    }
  }
  return pipeReducerBushingModelDefinitionSchema.parse(props)
}
