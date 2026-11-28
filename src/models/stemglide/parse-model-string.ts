import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { stemGlideModelDefinitionSchema } from "./schema"

const lengths = {
  od: "padOuterDiameter",
  padh: "padHeight",
  stemod: "stemOuterDiameter",
  steml: "stemLength",
  barbod: "barbOuterDiameter",
} as const

export function parseStemGlideModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "stemglide" || tokens[0]?.toLowerCase() !== "stemglide") {
    throw new Error("Expected stemglide without an inline value")
  }
  const props: Record<string, unknown> = { fn: "stemglide" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for stemglide`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "barbs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "barbs")) {
        throw new Error("Duplicate stemglide barbs")
      }
      props.barbs = parseGearInteger(tokenArg, "barbs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate stemglide property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown stemglide token "${token}"`)
    }
  }
  return stemGlideModelDefinitionSchema.parse(props)
}
