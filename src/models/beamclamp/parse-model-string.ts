import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { beamClampModelDefinitionSchema } from "./schema"

const lengths = {
  beamw: "beamWidth",
  beamt: "beamFlangeThickness",
  w: "bodyWidth",
  h: "height",
  jawt: "jawThickness",
  hookd: "hookDepth",
  adjusterd: "adjusterDiameter",
  eye: "eyeDiameter",
} as const

export function parseBeamClampModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "beamclamp" || tokens[0]?.toLowerCase() !== "beamclamp") {
    throw new Error("Expected beamclamp without an inline value")
  }
  const props: Record<string, unknown> = { fn: "beamclamp" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for beamclamp`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate beamclamp property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown beamclamp token "${token}"`)
    }
  }
  return beamClampModelDefinitionSchema.parse(props)
}
