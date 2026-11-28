import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { threadedPipeCapModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  h: "overallHeight",
  hexaf: "hexAcrossFlats",
  closedt: "closedEndThickness",
} as const

const selectors = {
  end: "endGender",
  profile: "bodyProfile",
  threadstandard: "threadStandard",
} as const

export function parseThreadedPipeCapModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "threadedpipecap" ||
    tokens[0]?.toLowerCase() !== "threadedpipecap"
  ) {
    throw new Error("Expected threadedpipecap without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "threadedpipecap" }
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
        throw new Error(`Duplicate threadedpipecap property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate threadedpipecap property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown threadedpipecap token "${token}"`)
    }
  }
  return threadedPipeCapModelDefinitionSchema.parse(props)
}
