import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackRowSpacerModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  t: "thickness",
  saddleid: "saddleInnerWidth",
  saddledepth: "saddleDepth",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchz: "pitchZ",
} as const

export function parseRackRowSpacerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rackrowspacer" ||
    tokens[0]?.toLowerCase() !== "rackrowspacer"
  ) {
    throw new Error("Expected rackrowspacer without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rackrowspacer" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rackrowspacer`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "endholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "endHoles")) {
        throw new Error("Duplicate rackrowspacer endholes")
      }
      props.endHoles = parseGearInteger(tokenArg, "endholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackrowspacer property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackrowspacer token "${token}"`)
    }
  }
  return rackRowSpacerModelDefinitionSchema.parse(props)
}
