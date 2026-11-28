import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { palletReceiverModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  railw: "railWidth",
  railh: "railHeight",
  railpitch: "railPitch",
  keyslotw: "keySlotWidth",
  keyslotd: "keySlotDepth",
  socketd: "socketDiameter",
  socketdepth: "socketDepth",
  pitchx: "pitchX",
  pitchy: "pitchY",
  hole: "holeDiameter",
  mountpitchx: "mountPitchX",
  mountpitchy: "mountPitchY",
} as const

export function parsePalletReceiverModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "palletreceiver" ||
    tokens[0]?.toLowerCase() !== "palletreceiver"
  ) {
    throw new Error("Expected palletreceiver without an inline value")
  }
  const props: Record<string, unknown> = { fn: "palletreceiver" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for palletreceiver`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rails") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rails")) {
        throw new Error("Duplicate palletreceiver rails")
      }
      props.rails = parseGearInteger(tokenArg, "rails")
    } else if (tokenName === "sockets") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "sockets")) {
        throw new Error("Duplicate palletreceiver sockets")
      }
      props.sockets = parseGearInteger(tokenArg, "sockets")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate palletreceiver mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate palletreceiver property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown palletreceiver token "${token}"`)
    }
  }
  return palletReceiverModelDefinitionSchema.parse(props)
}
