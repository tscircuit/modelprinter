import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rivetShelfBeamModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  h: "height",
  w: "width",
  t: "thickness",
  stepw: "stepWidth",
  steph: "stepHeight",
  studpitch: "studPitch",
  stem: "stemDiameter",
  head: "headDiameter",
  headt: "headThickness",
  neck: "neckLength",
} as const

export function parseRivetShelfBeamModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rivetshelfbeam" ||
    tokens[0]?.toLowerCase() !== "rivetshelfbeam"
  ) {
    throw new Error("Expected rivetshelfbeam without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rivetshelfbeam" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rivetshelfbeam`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "studsperend") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "studsPerEnd")) {
        throw new Error("Duplicate rivetshelfbeam studsperend")
      }
      props.studsPerEnd = parseGearInteger(tokenArg, "studsperend")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rivetshelfbeam property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rivetshelfbeam token "${token}"`)
    }
  }
  return rivetShelfBeamModelDefinitionSchema.parse(props)
}
