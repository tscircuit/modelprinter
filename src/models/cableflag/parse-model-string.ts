import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cableFlagModelDefinitionSchema } from "./schema"

const lengths = {
  w: "flagWidth",
  h: "flagHeight",
  t: "thickness",
  clipid: "clipInnerDiameter",
  offset: "neckOffset",
} as const

export function parseCableFlagModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "cableflag" || tokens[0]?.toLowerCase() !== "cableflag") {
    throw new Error("Expected cableflag without an inline value")
  }
  const props: Record<string, unknown> = { fn: "cableflag" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for cableflag`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "arc") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "clipArcAngle")) {
        throw new Error("Duplicate cableflag arc")
      }
      props.clipArcAngle = parseGearAngle(tokenArg, "arc")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate cableflag property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown cableflag token "${token}"`)
    }
  }
  return cableFlagModelDefinitionSchema.parse(props)
}
