import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tBoltModelDefinitionSchema } from "./schema"

const lengths = {
  m: "threadDiameter",
  l: "studLength",
  headw: "headWidth",
  headl: "headLength",
  headh: "headHeight",
  neckw: "neckWidth",
  neckh: "neckHeight",
} as const

const selectors = {
  spec: "spec",
  thread: "threadCoverage",
  head: "headProfile",
} as const

export function parseTBoltModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "tbolt" || tokens[0]?.toLowerCase() !== "tbolt") {
    throw new Error("Expected tbolt without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "tbolt" }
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
        throw new Error(`Duplicate tbolt property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tbolt property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tbolt token "${token}"`)
    }
  }
  return tBoltModelDefinitionSchema.parse(props)
}
