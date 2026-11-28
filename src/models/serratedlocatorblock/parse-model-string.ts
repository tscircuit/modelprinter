import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { serratedLocatorBlockModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  rackpitch: "rackPitch",
  rackdepth: "rackDepth",
  slotw: "slotWidth",
  slotl: "slotLength",
  steph: "stepHeight",
  stepd: "stepDepth",
} as const

export function parseSerratedLocatorBlockModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "serratedlocatorblock" ||
    tokens[0]?.toLowerCase() !== "serratedlocatorblock"
  ) {
    throw new Error("Expected serratedlocatorblock without an inline value")
  }
  const props: Record<string, unknown> = { fn: "serratedlocatorblock" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for serratedlocatorblock`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rackangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "rackAngle")) {
        throw new Error("Duplicate serratedlocatorblock rackangle")
      }
      props.rackAngle = parseGearAngle(tokenArg, "rackangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate serratedlocatorblock property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown serratedlocatorblock token "${token}"`)
    }
  }
  return serratedLocatorBlockModelDefinitionSchema.parse(props)
}
