import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackWireDeckModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  d: "depth",
  wire: "wireDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
  drop: "waterfallDrop",
  channelw: "channelWidth",
  channelh: "channelHeight",
  channelt: "channelThickness",
  channelpitch: "channelPitch",
} as const

export function parseRackWireDeckModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rackwiredeck" ||
    tokens[0]?.toLowerCase() !== "rackwiredeck"
  ) {
    throw new Error("Expected rackwiredeck without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rackwiredeck" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rackwiredeck`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "channels") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "channels")) {
        throw new Error("Duplicate rackwiredeck channels")
      }
      props.channels = parseGearInteger(tokenArg, "channels")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackwiredeck property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackwiredeck token "${token}"`)
    }
  }
  return rackWireDeckModelDefinitionSchema.parse(props)
}
