import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseQuickPlugModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  plugod: "plugOuterDiameter",
  l: "overallLength",
  groovew: "lockingGrooveWidth",
  grooved: "lockingGrooveRootDiameter",
  barbod: "barbCrestOuterDiameter",
} as const

const selectors = {
  connection: "latchProfile",
  end: "tailEndStyle",
} as const

export function parseHoseQuickPlugModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hosequickplug" ||
    tokens[0]?.toLowerCase() !== "hosequickplug"
  ) {
    throw new Error("Expected hosequickplug without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosequickplug" }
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
        throw new Error(`Duplicate hosequickplug property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosequickplug property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosequickplug token "${token}"`)
    }
  }
  return hoseQuickPlugModelDefinitionSchema.parse(props)
}
