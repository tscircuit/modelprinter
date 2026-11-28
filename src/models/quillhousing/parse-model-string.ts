import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { quillHousingModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  od: "outerDiameter",
  l: "length",
  flangeod: "flangeOuterDiameter",
  flanget: "flangeThickness",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
} as const

export function parseQuillHousingModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "quillhousing" ||
    tokens[0]?.toLowerCase() !== "quillhousing"
  ) {
    throw new Error("Expected quillhousing without an inline value")
  }
  const props: Record<string, unknown> = { fn: "quillhousing" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for quillhousing`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate quillhousing holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "clock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "clockAngle")) {
        throw new Error("Duplicate quillhousing clock")
      }
      props.clockAngle = parseGearAngle(tokenArg, "clock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate quillhousing property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown quillhousing token "${token}"`)
    }
  }
  return quillHousingModelDefinitionSchema.parse(props)
}
