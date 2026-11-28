import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { mixingNozzleHolderModelDefinitionSchema } from "./schema"

const lengths = {
  seatentry: "seatEntryDiameter",
  seatexit: "seatExitDiameter",
  seatl: "seatLength",
  l: "overallLength",
  splitw: "splitSlotWidth",
  basew: "baseWidth",
  basel: "baseLength",
  baset: "baseThickness",
  slotw: "slotWidth",
  slotl: "slotLength",
  pitch: "slotPitch",
} as const

export function parseMixingNozzleHolderModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "mixingnozzleholder" ||
    tokens[0]?.toLowerCase() !== "mixingnozzleholder"
  ) {
    throw new Error("Expected mixingnozzleholder without an inline value")
  }
  const props: Record<string, unknown> = { fn: "mixingnozzleholder" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for mixingnozzleholder`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mountslots") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mountSlots")) {
        throw new Error("Duplicate mixingnozzleholder mountslots")
      }
      props.mountSlots = parseGearInteger(tokenArg, "mountslots")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate mixingnozzleholder property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown mixingnozzleholder token "${token}"`)
    }
  }
  return mixingNozzleHolderModelDefinitionSchema.parse(props)
}
