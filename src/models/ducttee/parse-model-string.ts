import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductTeeModelDefinitionSchema } from "./schema"

const lengths = {
  mainod: "mainOuterDiameter",
  branchod: "branchOuterDiameter",
  mainl: "mainLength",
  branchl: "branchLength",
  branchpos: "branchPosition",
  wall: "wallThickness",
  crimpl: "crimpLength",
} as const

export function parseDuctTeeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ducttee" || tokens[0]?.toLowerCase() !== "ducttee") {
    throw new Error("Expected ducttee without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ducttee" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ducttee`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate ducttee angle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ducttee property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ducttee token "${token}"`)
    }
  }
  return ductTeeModelDefinitionSchema.parse(props)
}
