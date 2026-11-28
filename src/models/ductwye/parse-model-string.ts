import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductWyeModelDefinitionSchema } from "./schema"

const lengths = {
  mainod: "mainOuterDiameter",
  branchod: "branchOuterDiameter",
  mainl: "mainLength",
  branchl: "branchLength",
  branchpos: "branchPosition",
  wall: "wallThickness",
  crimpl: "crimpLength",
} as const

export function parseDuctWyeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ductwye" || tokens[0]?.toLowerCase() !== "ductwye") {
    throw new Error("Expected ductwye without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductwye" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductwye`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate ductwye angle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductwye property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductwye token "${token}"`)
    }
  }
  return ductWyeModelDefinitionSchema.parse(props)
}
