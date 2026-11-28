import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseScaffoldSleeveCouplerMetricSize } from "./normalize"
import { scaffoldSleeveCouplerModelDefinitionSchema } from "./schema"

const lengths = {
  id: "innerDiameter",
  wall: "wallThickness",
  l: "length",
  gap: "splitGap",
  gatew: "gateWidth",
  gatepitch: "gatePitch",
  hingepin: "hingePinDiameter",
} as const

export function parseScaffoldSleeveCouplerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "scaffoldsleevecoupler" ||
    tokens[0]?.toLowerCase() !== "scaffoldsleevecoupler"
  ) {
    throw new Error("Expected scaffoldsleevecoupler without an inline value")
  }
  const props: Record<string, unknown> = { fn: "scaffoldsleevecoupler" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for scaffoldsleevecoupler`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "clampThreadDiameter")) {
        throw new Error("Duplicate scaffoldsleevecoupler m")
      }
      props.clampThreadDiameter = parseScaffoldSleeveCouplerMetricSize(tokenArg)
    } else if (tokenName === "gates") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "gates")) {
        throw new Error("Duplicate scaffoldsleevecoupler gates")
      }
      props.gates = parseGearInteger(tokenArg, "gates")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate scaffoldsleevecoupler property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown scaffoldsleevecoupler token "${token}"`)
    }
  }
  return scaffoldSleeveCouplerModelDefinitionSchema.parse(props)
}
