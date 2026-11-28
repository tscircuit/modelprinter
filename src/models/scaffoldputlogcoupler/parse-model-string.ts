import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseScaffoldPutlogCouplerMetricSize } from "./normalize"
import { scaffoldPutlogCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  saddlet: "saddleThickness",
  saddlew: "saddleWidth",
  hingepin: "hingePinDiameter",
  bearerw: "bearerWidth",
  bearerd: "bearerDepth",
  hookdepth: "hookDepth",
} as const

export function parseScaffoldPutlogCouplerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "scaffoldputlogcoupler" ||
    tokens[0]?.toLowerCase() !== "scaffoldputlogcoupler"
  ) {
    throw new Error("Expected scaffoldputlogcoupler without an inline value")
  }
  const props: Record<string, unknown> = { fn: "scaffoldputlogcoupler" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for scaffoldputlogcoupler`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "clampm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate scaffoldputlogcoupler clampm")
      }
      props.clampThreadDiameter = parseScaffoldPutlogCouplerMetricSize(tokenArg)
    } else if (tokenName === "wrap") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate scaffoldputlogcoupler wrap")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrap")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate scaffoldputlogcoupler property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown scaffoldputlogcoupler token "${token}"`)
    }
  }
  return scaffoldPutlogCouplerModelDefinitionSchema.parse(props)
}
