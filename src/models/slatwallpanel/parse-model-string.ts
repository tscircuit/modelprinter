import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { slatwallPanelModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  t: "thickness",
  pitch: "slotPitch",
  slotmouth: "slotMouthHeight",
  slotcavity: "slotCavityHeight",
  slotdepth: "slotDepth",
  firstslot: "firstSlotOffset",
} as const

export function parseSlatwallPanelModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "slatwallpanel" ||
    tokens[0]?.toLowerCase() !== "slatwallpanel"
  ) {
    throw new Error("Expected slatwallpanel without an inline value")
  }
  const props: Record<string, unknown> = { fn: "slatwallpanel" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for slatwallpanel`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "slots") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "slots")) {
        throw new Error("Duplicate slatwallpanel slots")
      }
      props.slots = parseGearInteger(tokenArg, "slots")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate slatwallpanel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown slatwallpanel token "${token}"`)
    }
  }
  return slatwallPanelModelDefinitionSchema.parse(props)
}
