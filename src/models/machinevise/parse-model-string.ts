import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { machineViseModelDefinitionSchema } from "./schema"

const lengths = {
  jaww: "jawWidth",
  jawh: "jawHeight",
  open: "jawOpening",
  bodyl: "bodyLength",
  bodyw: "bodyWidth",
  h: "overallHeight",
  slotw: "slotWidth",
  slotl: "slotLength",
  mountpitchx: "mountPitchX",
  mountpitchy: "mountPitchY",
} as const

export function parseMachineViseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "machinevise" || tokens[0]?.toLowerCase() !== "machinevise") {
    throw new Error("Expected machinevise without an inline value")
  }
  const props: Record<string, unknown> = { fn: "machinevise" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for machinevise`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mountslots") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mountSlots")) {
        throw new Error("Duplicate machinevise mountslots")
      }
      props.mountSlots = parseGearInteger(tokenArg, "mountslots")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate machinevise property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown machinevise token "${token}"`)
    }
  }
  return machineViseModelDefinitionSchema.parse(props)
}
