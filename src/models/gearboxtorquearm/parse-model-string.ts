import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { gearboxTorqueArmModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  hubod: "hubOuterDiameter",
  hubl: "hubLength",
  keyw: "keywayWidth",
  keyd: "keywayDepth",
  arml: "armOverallLength",
  armw: "armWidth",
  armt: "armThickness",
  eye: "anchorEyeDiameter",
  eyecenter: "eyeCenterDistance",
} as const

export function parseGearboxTorqueArmModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "gearboxtorquearm" ||
    tokens[0]?.toLowerCase() !== "gearboxtorquearm"
  ) {
    throw new Error("Expected gearboxtorquearm without an inline value")
  }
  const props: Record<string, unknown> = { fn: "gearboxtorquearm" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for gearboxtorquearm`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate gearboxtorquearm property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown gearboxtorquearm token "${token}"`)
    }
  }
  return gearboxTorqueArmModelDefinitionSchema.parse(props)
}
