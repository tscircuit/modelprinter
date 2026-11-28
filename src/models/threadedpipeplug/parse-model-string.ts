import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { threadedPipePlugModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  h: "overallHeight",
  hexaf: "hexAcrossFlats",
  headh: "headHeight",
} as const

const selectors = {
  end: "endGender",
  profile: "headProfile",
  threadstandard: "threadStandard",
} as const

export function parseThreadedPipePlugModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "threadedpipeplug" ||
    tokens[0]?.toLowerCase() !== "threadedpipeplug"
  ) {
    throw new Error("Expected threadedpipeplug without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "threadedpipeplug" }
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
        throw new Error(`Duplicate threadedpipeplug property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate threadedpipeplug property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown threadedpipeplug token "${token}"`)
    }
  }
  return threadedPipePlugModelDefinitionSchema.parse(props)
}
