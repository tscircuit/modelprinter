import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { jibCranePivotMountModelDefinitionSchema } from "./schema"

const lengths = {
  w: "plateWidth",
  h: "plateHeight",
  reach: "pivotReach",
  wall: "wallThickness",
  bore: "pivotBoreDiameter",
  borepitch: "pivotBorePitch",
  hole: "mountHoleDiameter",
  pitchx: "mountPitchX",
  pitchz: "mountPitchZ",
} as const

export function parseJibCranePivotMountModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "jibcranepivotmount" ||
    tokens[0]?.toLowerCase() !== "jibcranepivotmount"
  ) {
    throw new Error("Expected jibcranepivotmount without an inline value")
  }
  const props: Record<string, unknown> = { fn: "jibcranepivotmount" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for jibcranepivotmount`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "pivotbores") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "pivotBores")) {
        throw new Error("Duplicate jibcranepivotmount pivotbores")
      }
      props.pivotBores = parseGearInteger(tokenArg, "pivotbores")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate jibcranepivotmount mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate jibcranepivotmount property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown jibcranepivotmount token "${token}"`)
    }
  }
  return jibCranePivotMountModelDefinitionSchema.parse(props)
}
