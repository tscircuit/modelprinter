import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { drumGripModelDefinitionSchema } from "./schema"

const lengths = {
  span: "span",
  h: "height",
  jaww: "jawWidth",
  jawt: "jawThickness",
  jawlip: "jawLipDepth",
  pivot: "pivotDiameter",
  upperhole: "upperHoleDiameter",
  armt: "armThickness",
} as const

export function parseDrumGripModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "drumgrip" || tokens[0]?.toLowerCase() !== "drumgrip") {
    throw new Error("Expected drumgrip without an inline value")
  }
  const props: Record<string, unknown> = { fn: "drumgrip" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for drumgrip`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate drumgrip property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown drumgrip token "${token}"`)
    }
  }
  return drumGripModelDefinitionSchema.parse(props)
}
