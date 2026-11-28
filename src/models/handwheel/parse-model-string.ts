import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { handwheelModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  bore: "boreDiameter",
  handled: "handleGripDiameter",
  keyw: "keywayWidth",
  handleoffset: "handleRadialOffset",
} as const

const selectors = {
  mount: "hubMountStyle",
  handlemount: "handleAttachment",
} as const

export function parseHandwheelModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "handwheel" || tokens[0]?.toLowerCase() !== "handwheel") {
    throw new Error("Expected handwheel without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "handwheel" }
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
        throw new Error(`Duplicate handwheel property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "spokes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "spokes")) {
        throw new Error("Duplicate handwheel spokes")
      }
      props.spokes = parseGearInteger(tokenArg, "spokes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate handwheel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown handwheel token "${token}"`)
    }
  }
  return handwheelModelDefinitionSchema.parse(props)
}
