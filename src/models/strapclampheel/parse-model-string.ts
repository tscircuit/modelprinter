import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { strapClampHeelModelDefinitionSchema } from "./schema"

const lengths = {
  basel: "baseLength",
  basew: "baseWidth",
  h: "height",
  seatr: "seatRadius",
  seatdepth: "seatDepth",
  keyw: "keyWidth",
  keyh: "keyHeight",
  keyl: "keyLength",
} as const

export function parseStrapClampHeelModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "strapclampheel" ||
    tokens[0]?.toLowerCase() !== "strapclampheel"
  ) {
    throw new Error("Expected strapclampheel without an inline value")
  }
  const props: Record<string, unknown> = { fn: "strapclampheel" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for strapclampheel`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate strapclampheel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown strapclampheel token "${token}"`)
    }
  }
  return strapClampHeelModelDefinitionSchema.parse(props)
}
