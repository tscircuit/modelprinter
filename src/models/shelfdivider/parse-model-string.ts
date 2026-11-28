import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { shelfDividerModelDefinitionSchema } from "./schema"

const lengths = {
  h: "height",
  d: "depth",
  wire: "wireDiameter",
  pitch: "crossbarPitch",
  hookgap: "hookGap",
  hookid: "hookInnerDiameter",
  hookreturn: "hookReturnLength",
} as const

export function parseShelfDividerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "shelfdivider" ||
    tokens[0]?.toLowerCase() !== "shelfdivider"
  ) {
    throw new Error("Expected shelfdivider without an inline value")
  }
  const props: Record<string, unknown> = { fn: "shelfdivider" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for shelfdivider`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "crossbars") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "crossbars")) {
        throw new Error("Duplicate shelfdivider crossbars")
      }
      props.crossbars = parseGearInteger(tokenArg, "crossbars")
    } else if (tokenName === "hooks") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "hooks")) {
        throw new Error("Duplicate shelfdivider hooks")
      }
      props.hooks = parseGearInteger(tokenArg, "hooks")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shelfdivider property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shelfdivider token "${token}"`)
    }
  }
  return shelfDividerModelDefinitionSchema.parse(props)
}
