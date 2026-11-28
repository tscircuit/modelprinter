import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pushCapModelDefinitionSchema } from "./schema"

const lengths = {
  shaftd: "shaftDiameter",
  rootid: "rootInnerDiameter",
  od: "outerDiameter",
  h: "height",
  wall: "wallThickness",
  toothl: "toothLength",
} as const

export function parsePushCapModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "pushcap" || tokens[0]?.toLowerCase() !== "pushcap") {
    throw new Error("Expected pushcap without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pushcap" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pushcap`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "closedcap") {
      if (Object.hasOwn(props, "closedCap")) {
        throw new Error("Duplicate pushcap closedcap flag")
      }
      props.closedCap = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "teeth") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "teeth")) {
        throw new Error("Duplicate pushcap teeth")
      }
      props.teeth = parseGearInteger(tokenArg, "teeth")
    } else if (tokenName === "toothangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "toothAngle")) {
        throw new Error("Duplicate pushcap toothangle")
      }
      props.toothAngle = parseGearAngle(tokenArg, "toothangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pushcap property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pushcap token "${token}"`)
    }
  }
  return pushCapModelDefinitionSchema.parse(props)
}
