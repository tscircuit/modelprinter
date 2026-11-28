import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rodEndBearingModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  m: "threadSize",
  bodyw: "housingOuterWidth",
  shankl: "shankLength",
} as const

const selectors = {
  threadgender: "threadGender",
} as const

export function parseRodEndBearingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rodendbearing" ||
    tokens[0]?.toLowerCase() !== "rodendbearing"
  ) {
    throw new Error("Expected rodendbearing without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "rodendbearing" }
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
        throw new Error(`Duplicate rodendbearing property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rodendbearing property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rodendbearing token "${token}"`)
    }
  }
  return rodEndBearingModelDefinitionSchema.parse(props)
}
