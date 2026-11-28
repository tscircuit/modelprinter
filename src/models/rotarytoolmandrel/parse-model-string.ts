import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseRotaryToolMandrelMetricSize } from "./normalize"
import { rotaryToolMandrelModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  l: "overallLength",
  bossd: "bossDiameter",
  bossl: "bossLength",
  head: "headDiameter",
  headh: "headHeight",
} as const

export function parseRotaryToolMandrelModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rotarytoolmandrel" ||
    tokens[0]?.toLowerCase() !== "rotarytoolmandrel"
  ) {
    throw new Error("Expected rotarytoolmandrel without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rotarytoolmandrel" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rotarytoolmandrel`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "screwThreadDiameter")) {
        throw new Error("Duplicate rotarytoolmandrel m")
      }
      props.screwThreadDiameter = parseRotaryToolMandrelMetricSize(tokenArg)
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rotarytoolmandrel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rotarytoolmandrel token "${token}"`)
    }
  }
  return rotaryToolMandrelModelDefinitionSchema.parse(props)
}
