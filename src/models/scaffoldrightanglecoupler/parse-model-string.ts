import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseScaffoldRightAngleCouplerMetricSize } from "./normalize"
import { scaffoldRightAngleCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  saddlet: "saddleThickness",
  saddlew: "saddleWidth",
  centergap: "centerGap",
  hingepin: "hingePinDiameter",
} as const

export function parseScaffoldRightAngleCouplerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "scaffoldrightanglecoupler" ||
    tokens[0]?.toLowerCase() !== "scaffoldrightanglecoupler"
  ) {
    throw new Error(
      "Expected scaffoldrightanglecoupler without an inline value",
    )
  }
  const props: Record<string, unknown> = { fn: "scaffoldrightanglecoupler" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for scaffoldrightanglecoupler`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "clampm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate scaffoldrightanglecoupler clampm")
      }
      props.clampThreadDiameter =
        parseScaffoldRightAngleCouplerMetricSize(tokenArg)
    } else if (tokenName === "wrap") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate scaffoldrightanglecoupler wrap")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrap")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "crossingAngle")) {
        throw new Error("Duplicate scaffoldrightanglecoupler angle")
      }
      props.crossingAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate scaffoldrightanglecoupler property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown scaffoldrightanglecoupler token "${token}"`)
    }
  }
  return scaffoldRightAngleCouplerModelDefinitionSchema.parse(props)
}
