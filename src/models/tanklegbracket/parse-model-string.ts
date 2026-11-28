import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tankLegBracketModelDefinitionSchema } from "./schema"

const lengths = {
  tankod: "tankOuterDiameter",
  padw: "padWidth",
  padh: "padHeight",
  padt: "padThickness",
  socketentry: "socketEntryWidth",
  socketbottom: "socketBottomWidth",
  socketdepth: "socketDepth",
  socketwall: "socketWall",
  crossbolt: "crossBoltDiameter",
  boltz: "crossBoltElevation",
} as const

export function parseTankLegBracketModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "tanklegbracket" ||
    tokens[0]?.toLowerCase() !== "tanklegbracket"
  ) {
    throw new Error("Expected tanklegbracket without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tanklegbracket" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for tanklegbracket`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tanklegbracket property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tanklegbracket token "${token}"`)
    }
  }
  return tankLegBracketModelDefinitionSchema.parse(props)
}
