import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { chuckJawModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  steph: "stepHeight",
  stepl: "stepLength",
  rackpitch: "rackPitch",
  rackdepth: "rackDepth",
  hole: "holeDiameter",
  pitch: "mountPitch",
} as const

export function parseChuckJawModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "chuckjaw" || tokens[0]?.toLowerCase() !== "chuckjaw") {
    throw new Error("Expected chuckjaw without an inline value")
  }
  const props: Record<string, unknown> = { fn: "chuckjaw" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for chuckjaw`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "steps") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "steps")) {
        throw new Error("Duplicate chuckjaw steps")
      }
      props.steps = parseGearInteger(tokenArg, "steps")
    } else if (tokenName === "teeth") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "teeth")) {
        throw new Error("Duplicate chuckjaw teeth")
      }
      props.teeth = parseGearInteger(tokenArg, "teeth")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate chuckjaw mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate chuckjaw property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown chuckjaw token "${token}"`)
    }
  }
  return chuckJawModelDefinitionSchema.parse(props)
}
