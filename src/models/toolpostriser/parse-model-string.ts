import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { toolpostRiserModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  l: "length",
  h: "height",
  topregister: "topRegisterDiameter",
  registerh: "registerHeight",
  dovetailw: "dovetailWidth",
  dovetailh: "dovetailHeight",
  baseslotw: "baseSlotWidth",
  baseslotl: "baseSlotLength",
} as const

export function parseToolpostRiserModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toolpostriser" ||
    tokens[0]?.toLowerCase() !== "toolpostriser"
  ) {
    throw new Error("Expected toolpostriser without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toolpostriser" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toolpostriser`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "dovetailAngle")) {
        throw new Error("Duplicate toolpostriser angle")
      }
      props.dovetailAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toolpostriser property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toolpostriser token "${token}"`)
    }
  }
  return toolpostRiserModelDefinitionSchema.parse(props)
}
