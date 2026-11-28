import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseMoldMountingClampMetricSize } from "./normalize"
import { moldMountingClampModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  hookl: "hookLength",
  hookd: "hookDrop",
  pivot: "pivotDiameter",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
  wedgel: "wedgeLength",
  wedgew: "wedgeWidth",
} as const

export function parseMoldMountingClampModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "moldmountingclamp" ||
    tokens[0]?.toLowerCase() !== "moldmountingclamp"
  ) {
    throw new Error("Expected moldmountingclamp without an inline value")
  }
  const props: Record<string, unknown> = { fn: "moldmountingclamp" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for moldmountingclamp`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "drivem") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "driveThreadDiameter")) {
        throw new Error("Duplicate moldmountingclamp drivem")
      }
      props.driveThreadDiameter = parseMoldMountingClampMetricSize(tokenArg)
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate moldmountingclamp mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "wedgeangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wedgeAngle")) {
        throw new Error("Duplicate moldmountingclamp wedgeangle")
      }
      props.wedgeAngle = parseGearAngle(tokenArg, "wedgeangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate moldmountingclamp property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown moldmountingclamp token "${token}"`)
    }
  }
  return moldMountingClampModelDefinitionSchema.parse(props)
}
