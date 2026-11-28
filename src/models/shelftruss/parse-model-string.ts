import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { shelfTrussModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  h: "height",
  wire: "wireDiameter",
  webpitch: "webPitch",
  tabw: "tabWidth",
  tabl: "tabLength",
  hole: "holeDiameter",
} as const

export function parseShelfTrussModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "shelftruss" || tokens[0]?.toLowerCase() !== "shelftruss") {
    throw new Error("Expected shelftruss without an inline value")
  }
  const props: Record<string, unknown> = { fn: "shelftruss" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for shelftruss`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "endtabs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "endTabs")) {
        throw new Error("Duplicate shelftruss endtabs")
      }
      props.endTabs = parseGearInteger(tokenArg, "endtabs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shelftruss property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shelftruss token "${token}"`)
    }
  }
  return shelfTrussModelDefinitionSchema.parse(props)
}
