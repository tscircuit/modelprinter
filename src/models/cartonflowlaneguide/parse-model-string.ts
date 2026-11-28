import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cartonFlowLaneGuideModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  h: "height",
  t: "thickness",
  basew: "baseWidth",
  entryw: "entryWidth",
  entryl: "entryLength",
  hookw: "hookWidth",
  hookd: "hookDepth",
  hookthroat: "hookThroat",
} as const

export function parseCartonFlowLaneGuideModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "cartonflowlaneguide" ||
    tokens[0]?.toLowerCase() !== "cartonflowlaneguide"
  ) {
    throw new Error("Expected cartonflowlaneguide without an inline value")
  }
  const props: Record<string, unknown> = { fn: "cartonflowlaneguide" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for cartonflowlaneguide`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hooks") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "hooks")) {
        throw new Error("Duplicate cartonflowlaneguide hooks")
      }
      props.hooks = parseGearInteger(tokenArg, "hooks")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate cartonflowlaneguide property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown cartonflowlaneguide token "${token}"`)
    }
  }
  return cartonFlowLaneGuideModelDefinitionSchema.parse(props)
}
