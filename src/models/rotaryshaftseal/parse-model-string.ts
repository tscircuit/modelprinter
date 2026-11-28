import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rotaryShaftSealModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  h: "height",
  caset: "caseThickness",
  lipod: "lipOuterDiameter",
} as const

export function parseRotaryShaftSealModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rotaryshaftseal" ||
    tokens[0]?.toLowerCase() !== "rotaryshaftseal"
  ) {
    throw new Error("Expected rotaryshaftseal without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rotaryshaftseal" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rotaryshaftseal`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "garterspring") {
      if (Object.hasOwn(props, "garterSpring")) {
        throw new Error("Duplicate rotaryshaftseal garterspring flag")
      }
      props.garterSpring = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rotaryshaftseal property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rotaryshaftseal token "${token}"`)
    }
  }
  return rotaryShaftSealModelDefinitionSchema.parse(props)
}
