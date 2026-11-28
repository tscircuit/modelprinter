import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hoseQuickCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  hoseid: "hoseInnerDiameter",
  bodyod: "sleeveOuterDiameter",
  l: "overallLength",
  plugod: "matingPlugOuterDiameter",
  lockgroove: "ballLockGrooveWidth",
  barbod: "barbCrestOuterDiameter",
  sleevel: "releaseSleeveLength",
} as const

const selectors = {
  connection: "latchMechanism",
  end: "tailEndStyle",
} as const

export function parseHoseQuickCouplerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "hosequickcoupler" ||
    tokens[0]?.toLowerCase() !== "hosequickcoupler"
  ) {
    throw new Error("Expected hosequickcoupler without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "hosequickcoupler" }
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
        throw new Error(`Duplicate hosequickcoupler property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hosequickcoupler property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hosequickcoupler token "${token}"`)
    }
  }
  return hoseQuickCouplerModelDefinitionSchema.parse(props)
}
