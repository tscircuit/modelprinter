import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseToeboardClipMetricSize } from "./normalize"
import { toeboardClipModelDefinitionSchema } from "./schema"

const lengths = {
  postod: "postOuterDiameter",
  boardt: "boardThickness",
  h: "height",
  w: "width",
  t: "stripThickness",
  pocketd: "pocketDepth",
  pocketl: "pocketLength",
} as const

export function parseToeboardClipModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toeboardclip" ||
    tokens[0]?.toLowerCase() !== "toeboardclip"
  ) {
    throw new Error("Expected toeboardclip without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toeboardclip" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toeboardclip`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate toeboardclip m")
      }
      props.clampThreadDiameter = parseToeboardClipMetricSize(tokenArg)
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toeboardclip property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toeboardclip token "${token}"`)
    }
  }
  return toeboardClipModelDefinitionSchema.parse(props)
}
