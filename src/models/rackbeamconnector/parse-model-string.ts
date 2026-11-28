import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackBeamConnectorModelDefinitionSchema } from "./schema"

const lengths = {
  h: "height",
  w: "width",
  t: "thickness",
  hookpitch: "hookPitch",
  hookw: "hookWidth",
  hookdrop: "hookDrop",
  hookdepth: "hookDepth",
  throat: "throatGap",
  hole: "holeDiameter",
  beampitch: "beamHolePitch",
} as const

export function parseRackBeamConnectorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rackbeamconnector" ||
    tokens[0]?.toLowerCase() !== "rackbeamconnector"
  ) {
    throw new Error("Expected rackbeamconnector without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rackbeamconnector" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rackbeamconnector`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hooks") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "hooks")) {
        throw new Error("Duplicate rackbeamconnector hooks")
      }
      props.hooks = parseGearInteger(tokenArg, "hooks")
    } else if (tokenName === "beamholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "beamHoles")) {
        throw new Error("Duplicate rackbeamconnector beamholes")
      }
      props.beamHoles = parseGearInteger(tokenArg, "beamholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackbeamconnector property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackbeamconnector token "${token}"`)
    }
  }
  return rackBeamConnectorModelDefinitionSchema.parse(props)
}
