import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { keyholeShelfBracketModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  h: "height",
  t: "thickness",
  edgeflange: "edgeFlangeWidth",
  pitch: "hookPitch",
  hookw: "hookWidth",
  hookh: "hookHeight",
  hookdepth: "hookDepth",
  throat: "throatWidth",
} as const

export function parseKeyholeShelfBracketModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "keyholeshelfbracket" ||
    tokens[0]?.toLowerCase() !== "keyholeshelfbracket"
  ) {
    throw new Error("Expected keyholeshelfbracket without an inline value")
  }
  const props: Record<string, unknown> = { fn: "keyholeshelfbracket" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for keyholeshelfbracket`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hooks") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "hooks")) {
        throw new Error("Duplicate keyholeshelfbracket hooks")
      }
      props.hooks = parseGearInteger(tokenArg, "hooks")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate keyholeshelfbracket property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown keyholeshelfbracket token "${token}"`)
    }
  }
  return keyholeShelfBracketModelDefinitionSchema.parse(props)
}
