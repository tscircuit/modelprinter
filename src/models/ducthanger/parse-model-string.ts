import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductHangerModelDefinitionSchema } from "./schema"

const lengths = {
  ductod: "ductOuterDiameter",
  bandw: "bandWidth",
  t: "bandThickness",
  drop: "dropLength",
  tabw: "tabWidth",
  tabt: "tabThickness",
  hole: "holeDiameter",
} as const

export function parseDuctHangerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ducthanger" || tokens[0]?.toLowerCase() !== "ducthanger") {
    throw new Error("Expected ducthanger without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ducthanger" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ducthanger`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "wrapangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate ducthanger wrapangle")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrapangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ducthanger property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ducthanger token "${token}"`)
    }
  }
  return ductHangerModelDefinitionSchema.parse(props)
}
