import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { machineBedModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  wall: "wallThickness",
  railw: "railWidth",
  railh: "railHeight",
  railpitch: "railPitch",
  ribt: "ribThickness",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseMachineBedModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "machinebed" || tokens[0]?.toLowerCase() !== "machinebed") {
    throw new Error("Expected machinebed without an inline value")
  }
  const props: Record<string, unknown> = { fn: "machinebed" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for machinebed`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "ribs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "ribs")) {
        throw new Error("Duplicate machinebed ribs")
      }
      props.ribs = parseGearInteger(tokenArg, "ribs")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate machinebed mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate machinebed property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown machinebed token "${token}"`)
    }
  }
  return machineBedModelDefinitionSchema.parse(props)
}
