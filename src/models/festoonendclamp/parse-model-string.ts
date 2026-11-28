import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseFestoonEndClampMetricSize } from "./normalize"
import { festoonEndClampModelDefinitionSchema } from "./schema"

const lengths = {
  trackw: "trackWidth",
  trackh: "trackHeight",
  clipwall: "clipWallThickness",
  w: "overallWidth",
  h: "overallHeight",
  cablew: "cableWindowWidth",
  saddler: "saddleRadius",
  pitch: "clampPitch",
} as const

export function parseFestoonEndClampModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "festoonendclamp" ||
    tokens[0]?.toLowerCase() !== "festoonendclamp"
  ) {
    throw new Error("Expected festoonendclamp without an inline value")
  }
  const props: Record<string, unknown> = { fn: "festoonendclamp" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for festoonendclamp`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "clampm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate festoonendclamp clampm")
      }
      props.clampThreadDiameter = parseFestoonEndClampMetricSize(tokenArg)
    } else if (tokenName === "mountm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "mountThreadDiameter")) {
        throw new Error("Duplicate festoonendclamp mountm")
      }
      props.mountThreadDiameter = parseFestoonEndClampMetricSize(tokenArg)
    } else if (tokenName === "clamps") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "clamps")) {
        throw new Error("Duplicate festoonendclamp clamps")
      }
      props.clamps = parseGearInteger(tokenArg, "clamps")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate festoonendclamp property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown festoonendclamp token "${token}"`)
    }
  }
  return festoonEndClampModelDefinitionSchema.parse(props)
}
