import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { squareTubeModelDefinitionSchema } from "./schema"

const lengths = {
  w: "outerWidth",
  wall: "wallThickness",
  l: "length",
  outerr: "outerCornerRadius",
  innerr: "innerCornerRadius",
} as const

export function parseSquareTubeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "squaretube" || tokens[0]?.toLowerCase() !== "squaretube") {
    throw new Error("Expected squaretube without an inline value")
  }
  const props: Record<string, unknown> = { fn: "squaretube" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for squaretube`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate squaretube property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown squaretube token "${token}"`)
    }
  }
  return squareTubeModelDefinitionSchema.parse(props)
}
