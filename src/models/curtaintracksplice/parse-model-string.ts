import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseCurtainTrackSpliceMetricSize } from "./normalize"
import { curtainTrackSpliceModelDefinitionSchema } from "./schema"

const lengths = {
  insidew: "insideWidth",
  insideh: "insideHeight",
  l: "length",
  t: "thickness",
  slot: "bottomSlotWidth",
  stopw: "stopWidth",
  stopz: "stopPosition",
  screwpitch: "screwPitch",
} as const

export function parseCurtainTrackSpliceModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "curtaintracksplice" ||
    tokens[0]?.toLowerCase() !== "curtaintracksplice"
  ) {
    throw new Error("Expected curtaintracksplice without an inline value")
  }
  const props: Record<string, unknown> = { fn: "curtaintracksplice" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for curtaintracksplice`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "setscrewThreadDiameter")) {
        throw new Error("Duplicate curtaintracksplice m")
      }
      props.setscrewThreadDiameter = parseCurtainTrackSpliceMetricSize(tokenArg)
    } else if (tokenName === "setscrews") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "setscrews")) {
        throw new Error("Duplicate curtaintracksplice setscrews")
      }
      props.setscrews = parseGearInteger(tokenArg, "setscrews")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate curtaintracksplice property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown curtaintracksplice token "${token}"`)
    }
  }
  return curtainTrackSpliceModelDefinitionSchema.parse(props)
}
