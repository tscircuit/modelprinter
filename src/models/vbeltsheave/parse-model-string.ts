import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { vBeltSheaveModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  bore: "boreDiameter",
  w: "rimWidth",
  groovew: "grooveTopWidth",
  groovedepth: "grooveDepth",
  keyw: "keywayWidth",
} as const

const selectors = {
  profile: "beltProfile",
  mount: "mountStyle",
} as const

export function parseVBeltSheaveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "vbeltsheave" || tokens[0]?.toLowerCase() !== "vbeltsheave") {
    throw new Error("Expected vbeltsheave without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "vbeltsheave" }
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
        throw new Error(`Duplicate vbeltsheave property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "grooveangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "grooveAngle")) {
        throw new Error("Duplicate vbeltsheave grooveangle")
      }
      props.grooveAngle = parseGearAngle(tokenArg, "grooveangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate vbeltsheave property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown vbeltsheave token "${token}"`)
    }
  }
  return vBeltSheaveModelDefinitionSchema.parse(props)
}
