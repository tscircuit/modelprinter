import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { sClipModelDefinitionSchema } from "./schema"

const lengths = {
  wire: "wireDiameter",
  l: "overallLength",
  w: "overallWidth",
  endradius: "endHookRadius",
  bridge: "bridgeLength",
  tipgap: "tipEntryGap",
} as const

export function parseSClipModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "sclip" || tokens[0]?.toLowerCase() !== "sclip") {
    throw new Error("Expected sclip without an inline value")
  }
  const props: Record<string, unknown> = { fn: "sclip" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for sclip`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "sform") {
      if (Object.hasOwn(props, "sForm")) {
        throw new Error("Duplicate sclip sform flag")
      }
      props.sForm = true
      continue
    }
    if (lower === "flatplane") {
      if (Object.hasOwn(props, "flatPlane")) {
        throw new Error("Duplicate sclip flatplane flag")
      }
      props.flatPlane = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate sclip property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown sclip token "${token}"`)
    }
  }
  return sClipModelDefinitionSchema.parse(props)
}
