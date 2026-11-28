import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { bevelGearModelDefinitionSchema } from "./schema"

const lengths = {
  module: "module",
  bore: "boreDiameter",
  facew: "faceWidth",
  keyw: "keywayWidth",
} as const

const selectors = {
  hand: "toothHand",
  mount: "mountStyle",
} as const

export function parseBevelGearModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "bevelgear" || tokens[0]?.toLowerCase() !== "bevelgear") {
    throw new Error("Expected bevelgear without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "bevelgear" }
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
        throw new Error(`Duplicate bevelgear property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "teeth") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "teeth")) {
        throw new Error("Duplicate bevelgear teeth")
      }
      props.teeth = parseGearInteger(tokenArg, "teeth")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "coneAngle")) {
        throw new Error("Duplicate bevelgear angle")
      }
      props.coneAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName === "pa") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "pressureAngle")) {
        throw new Error("Duplicate bevelgear pa")
      }
      props.pressureAngle = parseGearAngle(tokenArg, "pa")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate bevelgear property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown bevelgear token "${token}"`)
    }
  }
  return bevelGearModelDefinitionSchema.parse(props)
}
