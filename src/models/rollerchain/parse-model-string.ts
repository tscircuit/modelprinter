import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rollerChainModelDefinitionSchema } from "./schema"

const lengths = {
  pitch: "pitch",
  rollerd: "rollerDiameter",
  outerw: "outerWidth",
  pind: "pinDiameter",
  innerw: "innerClearanceWidth",
  bushingod: "bushingOuterDiameter",
} as const

const selectors = {
  style: "chainStyle",
} as const

export function parseRollerChainModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "rollerchain" || tokens[0]?.toLowerCase() !== "rollerchain") {
    throw new Error("Expected rollerchain without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "rollerchain" }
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
        throw new Error(`Duplicate rollerchain property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "links") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "links")) {
        throw new Error("Duplicate rollerchain links")
      }
      props.links = parseGearInteger(tokenArg, "links")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rollerchain property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rollerchain token "${token}"`)
    }
  }
  return rollerChainModelDefinitionSchema.parse(props)
}
