import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { carriageBoltModelDefinitionSchema } from "./schema"

const lengths = {
  m: "threadDiameter",
  l: "overallShankLength",
  threadl: "threadLength",
  headod: "headOuterDiameter",
  headh: "headHeight",
  neckw: "neckAcrossFlats",
  neckl: "neckLength",
} as const

const selectors = {
  spec: "spec",
  head: "headStyle",
  neck: "neckProfile",
  tip: "tipStyle",
} as const

export function parseCarriageBoltModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "carriagebolt" ||
    tokens[0]?.toLowerCase() !== "carriagebolt"
  ) {
    throw new Error("Expected carriagebolt without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "carriagebolt" }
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
        throw new Error(`Duplicate carriagebolt property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate carriagebolt property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown carriagebolt token "${token}"`)
    }
  }
  return carriageBoltModelDefinitionSchema.parse(props)
}
