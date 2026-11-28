import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { toolChangeGripperModelDefinitionSchema } from "./schema"

const lengths = {
  span: "jawSpan",
  h: "overallHeight",
  t: "plateThickness",
  seatid: "seatInnerDiameter",
  groovew: "grooveWidth",
  grooved: "grooveDepth",
  hole: "mountHoleDiameter",
  pitch: "mountPitch",
} as const

export function parseToolChangeGripperModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toolchangegripper" ||
    tokens[0]?.toLowerCase() !== "toolchangegripper"
  ) {
    throw new Error("Expected toolchangegripper without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toolchangegripper" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toolchangegripper`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate toolchangegripper mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "wrapangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate toolchangegripper wrapangle")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrapangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toolchangegripper property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toolchangegripper token "${token}"`)
    }
  }
  return toolChangeGripperModelDefinitionSchema.parse(props)
}
