import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  l: "length",
  wall: "wallThickness",
  stopdepth: "stopBeadDepth",
  stopw: "stopBeadWidth",
  stopz: "stopBeadZ",
} as const

export function parseDuctCouplerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ductcoupler" || tokens[0]?.toLowerCase() !== "ductcoupler") {
    throw new Error("Expected ductcoupler without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductcoupler" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductcoupler`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductcoupler property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductcoupler token "${token}"`)
    }
  }
  return ductCouplerModelDefinitionSchema.parse(props)
}
