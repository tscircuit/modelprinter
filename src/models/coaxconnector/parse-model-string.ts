import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { coaxConnectorModelDefinitionSchema } from "./schema"

const lengths = {
  barrelod: "barrelOuterDiameter",
  l: "overallLength",
  hex: "hexAcrossFlats",
  hexh: "hexHeight",
  taild: "solderTailDiameter",
  taill: "solderTailLength",
} as const

export function parseCoaxConnectorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "coaxconnector" ||
    tokens[0]?.toLowerCase() !== "coaxconnector"
  ) {
    throw new Error("Expected coaxconnector without an inline value")
  }
  const props: Record<string, unknown> = { fn: "coaxconnector" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for coaxconnector`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "panelmount") {
      if (Object.hasOwn(props, "panelMount")) {
        throw new Error("Duplicate coaxconnector panelmount flag")
      }
      props.panelMount = true
      continue
    }
    if (lower === "soldercup") {
      if (Object.hasOwn(props, "solderCup")) {
        throw new Error("Duplicate coaxconnector soldercup flag")
      }
      props.solderCup = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate coaxconnector property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown coaxconnector token "${token}"`)
    }
  }
  return coaxConnectorModelDefinitionSchema.parse(props)
}
