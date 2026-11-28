import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductDamperModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  l: "length",
  wall: "wallThickness",
  bladed: "bladeDiameter",
  bladet: "bladeThickness",
  shaft: "shaftDiameter",
  shaftz: "shaftZ",
  handlel: "handleLength",
  handlew: "handleWidth",
} as const

export function parseDuctDamperModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ductdamper" || tokens[0]?.toLowerCase() !== "ductdamper") {
    throw new Error("Expected ductdamper without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductdamper" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductdamper`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "openangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "openAngle")) {
        throw new Error("Duplicate ductdamper openangle")
      }
      props.openAngle = parseGearAngle(tokenArg, "openangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductdamper property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductdamper token "${token}"`)
    }
  }
  return ductDamperModelDefinitionSchema.parse(props)
}
