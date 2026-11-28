import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { toolTurretDiscModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  t: "thickness",
  pocketw: "pocketWidth",
  pocketh: "pocketHeight",
  pocketd: "pocketDepth",
  bore: "boreDiameter",
  keyw: "keywayWidth",
  keyd: "keywayDepth",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
} as const

export function parseToolTurretDiscModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toolturretdisc" ||
    tokens[0]?.toLowerCase() !== "toolturretdisc"
  ) {
    throw new Error("Expected toolturretdisc without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toolturretdisc" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toolturretdisc`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "pockets") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "pockets")) {
        throw new Error("Duplicate toolturretdisc pockets")
      }
      props.pockets = parseGearInteger(tokenArg, "pockets")
    } else if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate toolturretdisc holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName === "clock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "clockAngle")) {
        throw new Error("Duplicate toolturretdisc clock")
      }
      props.clockAngle = parseGearAngle(tokenArg, "clock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toolturretdisc property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toolturretdisc token "${token}"`)
    }
  }
  return toolTurretDiscModelDefinitionSchema.parse(props)
}
