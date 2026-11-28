import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseViseQuickChangeReceiverMetricSize } from "./normalize"
import { viseQuickChangeReceiverModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  dovetailhead: "dovetailHeadWidth",
  dovetailneck: "dovetailNeckWidth",
  dovetailh: "dovetailDepth",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseViseQuickChangeReceiverModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "visequickchangereceiver" ||
    tokens[0]?.toLowerCase() !== "visequickchangereceiver"
  ) {
    throw new Error("Expected visequickchangereceiver without an inline value")
  }
  const props: Record<string, unknown> = { fn: "visequickchangereceiver" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for visequickchangereceiver`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "lockm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "lockThreadDiameter")) {
        throw new Error("Duplicate visequickchangereceiver lockm")
      }
      props.lockThreadDiameter =
        parseViseQuickChangeReceiverMetricSize(tokenArg)
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate visequickchangereceiver mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "dovetailAngle")) {
        throw new Error("Duplicate visequickchangereceiver angle")
      }
      props.dovetailAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName === "lockwedge") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "lockWedgeAngle")) {
        throw new Error("Duplicate visequickchangereceiver lockwedge")
      }
      props.lockWedgeAngle = parseGearAngle(tokenArg, "lockwedge")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate visequickchangereceiver property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown visequickchangereceiver token "${token}"`)
    }
  }
  return viseQuickChangeReceiverModelDefinitionSchema.parse(props)
}
