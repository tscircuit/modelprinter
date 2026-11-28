import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { weldonLiftingTrunnionModelDefinitionSchema } from "./schema"

const lengths = {
  pin: "pinDiameter",
  pinl: "pinLength",
  cap: "capDiameter",
  capt: "capThickness",
  saddlew: "saddleWidth",
  saddleh: "saddleHeight",
  saddlet: "saddleThickness",
  saddler: "saddleRadius",
} as const

export function parseWeldonLiftingTrunnionModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "weldonliftingtrunnion" ||
    tokens[0]?.toLowerCase() !== "weldonliftingtrunnion"
  ) {
    throw new Error("Expected weldonliftingtrunnion without an inline value")
  }
  const props: Record<string, unknown> = { fn: "weldonliftingtrunnion" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for weldonliftingtrunnion`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate weldonliftingtrunnion property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown weldonliftingtrunnion token "${token}"`)
    }
  }
  return weldonLiftingTrunnionModelDefinitionSchema.parse(props)
}
