import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { safetyClipModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  l: "length",
  strip: "stripThickness",
  gap: "jawGap",
  slotw: "slotWidth",
  slotl: "slotLength",
} as const

export function parseSafetyClipModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "safetyclip" || tokens[0]?.toLowerCase() !== "safetyclip") {
    throw new Error("Expected safetyclip without an inline value")
  }
  const props: Record<string, unknown> = { fn: "safetyclip" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for safetyclip`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "uform") {
      if (Object.hasOwn(props, "uForm")) {
        throw new Error("Duplicate safetyclip uform flag")
      }
      props.uForm = true
      continue
    }
    if (lower === "hookedends") {
      if (Object.hasOwn(props, "hookedEnds")) {
        throw new Error("Duplicate safetyclip hookedends flag")
      }
      props.hookedEnds = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate safetyclip property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown safetyclip token "${token}"`)
    }
  }
  return safetyClipModelDefinitionSchema.parse(props)
}
