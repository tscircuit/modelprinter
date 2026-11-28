import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { spreaderBarModelDefinitionSchema } from "./schema"

const lengths = {
  span: "span",
  od: "outerDiameter",
  wall: "wallThickness",
  endplates: "endPlateThickness",
  upperhole: "upperHoleDiameter",
  lowerhole: "lowerHoleDiameter",
  lugw: "lugWidth",
  lugh: "lugHeight",
  holepitch: "holePitch",
} as const

export function parseSpreaderBarModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "spreaderbar" || tokens[0]?.toLowerCase() !== "spreaderbar") {
    throw new Error("Expected spreaderbar without an inline value")
  }
  const props: Record<string, unknown> = { fn: "spreaderbar" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for spreaderbar`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate spreaderbar property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown spreaderbar token "${token}"`)
    }
  }
  return spreaderBarModelDefinitionSchema.parse(props)
}
