import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { crossedRollerBearingModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  od: "outerDiameter",
  w: "width",
  pcd: "boltPcd",
  holed: "holeDiameter",
} as const

export function parseCrossedRollerBearingModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "crossedrollerbearing" ||
    tokens[0]?.toLowerCase() !== "crossedrollerbearing"
  ) {
    throw new Error("Expected crossedrollerbearing without an inline value")
  }
  const props: Record<string, unknown> = { fn: "crossedrollerbearing" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for crossedrollerbearing`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "faceholes") {
      if (Object.hasOwn(props, "faceHoles")) {
        throw new Error("Duplicate crossedrollerbearing faceholes flag")
      }
      props.faceHoles = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "rows") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "rows")) {
        throw new Error("Duplicate crossedrollerbearing rows")
      }
      props.rows = parseGearInteger(tokenArg, "rows")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate crossedrollerbearing property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown crossedrollerbearing token "${token}"`)
    }
  }
  return crossedRollerBearingModelDefinitionSchema.parse(props)
}
