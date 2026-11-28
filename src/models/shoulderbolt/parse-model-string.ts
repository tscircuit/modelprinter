import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { shoulderBoltModelDefinitionSchema } from "./schema"

const lengths = {
  m: "threadDiameter",
  d: "shoulderDiameter",
  shoulder: "shoulderLength",
  threadl: "threadLength",
  headod: "headOuterDiameter",
  headh: "headHeight",
  socketaf: "socketAcrossFlats",
  socketh: "socketDepth",
} as const

const selectors = {
  spec: "spec",
  drive: "driveStyle",
} as const

export function parseShoulderBoltModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "shoulderbolt" ||
    tokens[0]?.toLowerCase() !== "shoulderbolt"
  ) {
    throw new Error("Expected shoulderbolt without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "shoulderbolt" }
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
        throw new Error(`Duplicate shoulderbolt property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shoulderbolt property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shoulderbolt token "${token}"`)
    }
  }
  return shoulderBoltModelDefinitionSchema.parse(props)
}
