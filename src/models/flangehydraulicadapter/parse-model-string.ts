import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { flangeHydraulicAdapterModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  l: "overallLength",
  flangew: "flangeWidth",
  flangeh: "flangeHeight",
  flanget: "flangeThickness",
  holepx: "holePitchX",
  holepy: "holePitchY",
  holed: "mountHoleDiameter",
} as const

export function parseFlangeHydraulicAdapterModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "flangehydraulicadapter" ||
    tokens[0]?.toLowerCase() !== "flangehydraulicadapter"
  ) {
    throw new Error("Expected flangehydraulicadapter without an inline value")
  }
  const props: Record<string, unknown> = { fn: "flangehydraulicadapter" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for flangehydraulicadapter`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "flatface") {
      if (Object.hasOwn(props, "flatFace")) {
        throw new Error("Duplicate flangehydraulicadapter flatface flag")
      }
      props.flatFace = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mountHoles")) {
        throw new Error("Duplicate flangehydraulicadapter holes")
      }
      props.mountHoles = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate flangehydraulicadapter property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown flangehydraulicadapter token "${token}"`)
    }
  }
  return flangeHydraulicAdapterModelDefinitionSchema.parse(props)
}
