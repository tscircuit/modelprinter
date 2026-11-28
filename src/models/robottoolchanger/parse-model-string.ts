import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { robotToolChangerModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  h: "height",
  pilot: "pilotDiameter",
  pilotl: "pilotLength",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
  ball: "ballDiameter",
  ballpcd: "ballCircleDiameter",
  socketdepth: "socketDepth",
  lockstroke: "lockStroke",
} as const

export function parseRobotToolChangerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "robottoolchanger" ||
    tokens[0]?.toLowerCase() !== "robottoolchanger"
  ) {
    throw new Error("Expected robottoolchanger without an inline value")
  }
  const props: Record<string, unknown> = { fn: "robottoolchanger" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for robottoolchanger`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "baseholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "baseHoles")) {
        throw new Error("Duplicate robottoolchanger baseholes")
      }
      props.baseHoles = parseGearInteger(tokenArg, "baseholes")
    } else if (tokenName === "ballpockets") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "ballPockets")) {
        throw new Error("Duplicate robottoolchanger ballpockets")
      }
      props.ballPockets = parseGearInteger(tokenArg, "ballpockets")
    } else if (tokenName === "ballclock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "ballClockAngle")) {
        throw new Error("Duplicate robottoolchanger ballclock")
      }
      props.ballClockAngle = parseGearAngle(tokenArg, "ballclock")
    } else if (tokenName === "mountclock") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "mountClockAngle")) {
        throw new Error("Duplicate robottoolchanger mountclock")
      }
      props.mountClockAngle = parseGearAngle(tokenArg, "mountclock")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate robottoolchanger property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown robottoolchanger token "${token}"`)
    }
  }
  return robotToolChangerModelDefinitionSchema.parse(props)
}
