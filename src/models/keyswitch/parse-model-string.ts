import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { keySwitchModelDefinitionSchema } from "./schema"

const lengths = {
  cutout: "panelCutoutDiameter",
  headod: "bezelOuterDiameter",
  l: "overallLength",
} as const

export function parseKeySwitchModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "keyswitch" || tokens[0]?.toLowerCase() !== "keyswitch") {
    throw new Error("Expected keyswitch without an inline value")
  }
  const props: Record<string, unknown> = { fn: "keyswitch" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for keyswitch`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "straightslot") {
      if (Object.hasOwn(props, "straightKeySlot")) {
        throw new Error("Duplicate keyswitch straightslot flag")
      }
      props.straightKeySlot = true
      continue
    }
    if (lower === "threadnut") {
      if (Object.hasOwn(props, "threadNutMount")) {
        throw new Error("Duplicate keyswitch threadnut flag")
      }
      props.threadNutMount = true
      continue
    }
    if (lower === "rearcontacts") {
      if (Object.hasOwn(props, "rearContacts")) {
        throw new Error("Duplicate keyswitch rearcontacts flag")
      }
      props.rearContacts = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "positions") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "positions")) {
        throw new Error("Duplicate keyswitch positions")
      }
      props.positions = parseGearInteger(tokenArg, "positions")
    } else if (tokenName === "turn") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "turnAngle")) {
        throw new Error("Duplicate keyswitch turn")
      }
      props.turnAngle = parseGearAngle(tokenArg, "turn")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate keyswitch property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown keyswitch token "${token}"`)
    }
  }
  return keySwitchModelDefinitionSchema.parse(props)
}
