import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { shelfCrossBraceModelDefinitionSchema } from "./schema"

const lengths = {
  w: "bayWidth",
  h: "bayHeight",
  bar: "strapWidth",
  t: "strapThickness",
  pivot: "pivotHoleDiameter",
  hookw: "hookWidth",
  hookdepth: "hookDepth",
  hookthroat: "hookThroat",
} as const

export function parseShelfCrossBraceModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "shelfcrossbrace" ||
    tokens[0]?.toLowerCase() !== "shelfcrossbrace"
  ) {
    throw new Error("Expected shelfcrossbrace without an inline value")
  }
  const props: Record<string, unknown> = { fn: "shelfcrossbrace" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for shelfcrossbrace`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hooks") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "hooks")) {
        throw new Error("Duplicate shelfcrossbrace hooks")
      }
      props.hooks = parseGearInteger(tokenArg, "hooks")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shelfcrossbrace property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shelfcrossbrace token "${token}"`)
    }
  }
  return shelfCrossBraceModelDefinitionSchema.parse(props)
}
