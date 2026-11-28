import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { electronicsChassisModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  d: "depth",
  h: "height",
  t: "sheetThickness",
  bendr: "insideBendRadius",
  flange: "topReturnFlangeWidth",
} as const

const selectors = {
  shape: "chassisShape",
} as const

export function parseElectronicsChassisModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "electronicschassis" ||
    tokens[0]?.toLowerCase() !== "electronicschassis"
  ) {
    throw new Error("Expected electronicschassis without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "electronicschassis" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hp") {
      const tupleMatch = tokenArg.match(/^\(([^(),]+),([^(),]+)\)$/)
      if (!tupleMatch?.[1] || !tupleMatch[2]) {
        throw new Error(
          `Token "hp" requires two parenthesized lengths in "${token}"`,
        )
      }
      if (Object.hasOwn(props, "holePitch")) {
        throw new Error("Duplicate electronicschassis hp")
      }
      props.holePitch = [tupleMatch[1].trim(), tupleMatch[2].trim()]
    } else if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate electronicschassis property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate electronicschassis holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate electronicschassis property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown electronicschassis token "${token}"`)
    }
  }
  return electronicsChassisModelDefinitionSchema.parse(props)
}
