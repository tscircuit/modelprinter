import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseBoringBarHolderMetricSize } from "./normalize"
import { boringBarHolderModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  bore: "boreDiameter",
  borez: "boreZ",
  splitw: "splitSlotWidth",
  clamppitch: "clampPitch",
  mountbore: "mountBoreDiameter",
  mountpitch: "mountPitch",
} as const

export function parseBoringBarHolderModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "boringbarholder" ||
    tokens[0]?.toLowerCase() !== "boringbarholder"
  ) {
    throw new Error("Expected boringbarholder without an inline value")
  }
  const props: Record<string, unknown> = { fn: "boringbarholder" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for boringbarholder`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "clampm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate boringbarholder clampm")
      }
      props.clampThreadDiameter = parseBoringBarHolderMetricSize(tokenArg)
    } else if (tokenName === "clampholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "clampHoles")) {
        throw new Error("Duplicate boringbarholder clampholes")
      }
      props.clampHoles = parseGearInteger(tokenArg, "clampholes")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate boringbarholder mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate boringbarholder property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown boringbarholder token "${token}"`)
    }
  }
  return boringBarHolderModelDefinitionSchema.parse(props)
}
