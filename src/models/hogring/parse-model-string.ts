import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { hogRingModelDefinitionSchema } from "./schema"

const lengths = {
  wire: "wireDiameter",
  w: "width",
  h: "height",
  gap: "entryGap",
} as const

export function parseHogRingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "hogring" || tokens[0]?.toLowerCase() !== "hogring") {
    throw new Error("Expected hogring without an inline value")
  }
  const props: Record<string, unknown> = { fn: "hogring" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for hogring`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "cform") {
      if (Object.hasOwn(props, "cForm")) {
        throw new Error("Duplicate hogring cform flag")
      }
      props.cForm = true
      continue
    }
    if (lower === "pointedtips") {
      if (Object.hasOwn(props, "pointedTips")) {
        throw new Error("Duplicate hogring pointedtips flag")
      }
      props.pointedTips = true
      continue
    }
    if (lower === "openstate") {
      if (Object.hasOwn(props, "openState")) {
        throw new Error("Duplicate hogring openstate flag")
      }
      props.openState = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate hogring property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown hogring token "${token}"`)
    }
  }
  return hogRingModelDefinitionSchema.parse(props)
}
