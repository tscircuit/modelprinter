import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseScaffoldSwivelCouplerMetricSize } from "./normalize"
import { scaffoldSwivelCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  saddlet: "saddleThickness",
  saddlew: "saddleWidth",
  centergap: "centerGap",
  swivelpin: "swivelPinDiameter",
  hingepin: "hingePinDiameter",
} as const

export function parseScaffoldSwivelCouplerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "scaffoldswivelcoupler" ||
    tokens[0]?.toLowerCase() !== "scaffoldswivelcoupler"
  ) {
    throw new Error("Expected scaffoldswivelcoupler without an inline value")
  }
  const props: Record<string, unknown> = { fn: "scaffoldswivelcoupler" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for scaffoldswivelcoupler`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "clampm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate scaffoldswivelcoupler clampm")
      }
      props.clampThreadDiameter = parseScaffoldSwivelCouplerMetricSize(tokenArg)
    } else if (tokenName === "wrap") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate scaffoldswivelcoupler wrap")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrap")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "swivelAngle")) {
        throw new Error("Duplicate scaffoldswivelcoupler angle")
      }
      props.swivelAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate scaffoldswivelcoupler property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown scaffoldswivelcoupler token "${token}"`)
    }
  }
  return scaffoldSwivelCouplerModelDefinitionSchema.parse(props)
}
