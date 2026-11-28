import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ceilingAnchorModelDefinitionSchema } from "./schema"

const lengths = {
  shankd: "shankDiameter",
  l: "shankLength",
  eyeid: "eyeInnerDiameter",
  eyewire: "eyeWireDiameter",
  clipod: "clipOuterDiameter",
  clipl: "clipLength",
  coneod: "coneOuterDiameter",
  conel: "coneLength",
} as const

export function parseCeilingAnchorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "ceilinganchor" ||
    tokens[0]?.toLowerCase() !== "ceilinganchor"
  ) {
    throw new Error("Expected ceilinganchor without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ceilinganchor" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ceilinganchor`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "unset") {
      if (Object.hasOwn(props, "unset")) {
        throw new Error("Duplicate ceilinganchor unset flag")
      }
      props.unset = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ceilinganchor property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ceilinganchor token "${token}"`)
    }
  }
  return ceilingAnchorModelDefinitionSchema.parse(props)
}
