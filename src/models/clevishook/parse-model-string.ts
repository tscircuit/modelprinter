import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { clevisHookModelDefinitionSchema } from "./schema"

const lengths = {
  h: "height",
  w: "width",
  body: "bodySection",
  throat: "throatOpening",
  bendr: "bendRadius",
  forkgap: "forkGap",
  forkt: "forkEarThickness",
  pin: "pinDiameter",
} as const

export function parseClevisHookModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "clevishook" || tokens[0]?.toLowerCase() !== "clevishook") {
    throw new Error("Expected clevishook without an inline value")
  }
  const props: Record<string, unknown> = { fn: "clevishook" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for clevishook`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate clevishook property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown clevishook token "${token}"`)
    }
  }
  return clevisHookModelDefinitionSchema.parse(props)
}
