import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pressureGaugeModelDefinitionSchema } from "./schema"

const lengths = {
  dialod: "dialOuterDiameter",
  npt: "stemPipeSize",
  depth: "caseDepth",
  bezelod: "bezelOuterDiameter",
  steml: "stemLength",
} as const

const selectors = {
  mount: "mountLocation",
  case: "caseShape",
  stem: "stemGender",
  dial: "dialFaceStyle",
  threadstandard: "threadStandard",
} as const

export function parsePressureGaugeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pressuregauge" ||
    tokens[0]?.toLowerCase() !== "pressuregauge"
  ) {
    throw new Error("Expected pressuregauge without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "pressuregauge" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pressuregauge property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pressuregauge property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pressuregauge token "${token}"`)
    }
  }
  return pressureGaugeModelDefinitionSchema.parse(props)
}
