import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { vacuumFixturePlateModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  t: "thickness",
  groovew: "grooveWidth",
  grooved: "grooveDepth",
  pitch: "gridPitch",
  edge: "edgeMargin",
  portbspp: "portBsppNominal",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseVacuumFixturePlateModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "vacuumfixtureplate" ||
    tokens[0]?.toLowerCase() !== "vacuumfixtureplate"
  ) {
    throw new Error("Expected vacuumfixtureplate without an inline value")
  }
  const props: Record<string, unknown> = { fn: "vacuumfixtureplate" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for vacuumfixtureplate`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate vacuumfixtureplate mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate vacuumfixtureplate property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown vacuumfixtureplate token "${token}"`)
    }
  }
  return vacuumFixturePlateModelDefinitionSchema.parse(props)
}
