import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pinchValveModelDefinitionSchema } from "./schema"

const lengths = {
  hoseod: "hoseOuterDiameter",
  l: "length",
  w: "width",
  bodyh: "bodyHeight",
  channelid: "tubeChannelDiameter",
  holep: "holePitch",
  holed: "mountHoleDiameter",
  knobod: "knobOuterDiameter",
} as const

export function parsePinchValveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "pinchvalve" || tokens[0]?.toLowerCase() !== "pinchvalve") {
    throw new Error("Expected pinchvalve without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pinchvalve" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pinchvalve`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "screwplunger") {
      if (Object.hasOwn(props, "screwPlunger")) {
        throw new Error("Duplicate pinchvalve screwplunger flag")
      }
      props.screwPlunger = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mountHoles")) {
        throw new Error("Duplicate pinchvalve holes")
      }
      props.mountHoles = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pinchvalve property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pinchvalve token "${token}"`)
    }
  }
  return pinchValveModelDefinitionSchema.parse(props)
}
