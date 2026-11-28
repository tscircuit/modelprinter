import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseExpandingMandrelMetricSize } from "./normalize"
import { expandingMandrelModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  l: "length",
  gripod: "gripOuterDiameter",
  gripl: "gripLength",
  slotw: "slotWidth",
  conel: "coneLength",
} as const

export function parseExpandingMandrelModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "expandingmandrel" ||
    tokens[0]?.toLowerCase() !== "expandingmandrel"
  ) {
    throw new Error("Expected expandingmandrel without an inline value")
  }
  const props: Record<string, unknown> = { fn: "expandingmandrel" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for expandingmandrel`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "drawm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "drawThreadDiameter")) {
        throw new Error("Duplicate expandingmandrel drawm")
      }
      props.drawThreadDiameter = parseExpandingMandrelMetricSize(tokenArg)
    } else if (tokenName === "segments") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "segments")) {
        throw new Error("Duplicate expandingmandrel segments")
      }
      props.segments = parseGearInteger(tokenArg, "segments")
    } else if (tokenName === "conehalfangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "coneHalfAngle")) {
        throw new Error("Duplicate expandingmandrel conehalfangle")
      }
      props.coneHalfAngle = parseGearAngle(tokenArg, "conehalfangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate expandingmandrel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown expandingmandrel token "${token}"`)
    }
  }
  return expandingMandrelModelDefinitionSchema.parse(props)
}
