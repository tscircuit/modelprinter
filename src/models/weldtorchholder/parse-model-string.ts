import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { weldTorchHolderModelDefinitionSchema } from "./schema"

const lengths = {
  span: "saddleSpan",
  vdepth: "vGrooveDepth",
  saddlew: "saddleWidth",
  base: "baseSize",
  baset: "baseThickness",
  pivot: "pivotPinDiameter",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseWeldTorchHolderModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "weldtorchholder" ||
    tokens[0]?.toLowerCase() !== "weldtorchholder"
  ) {
    throw new Error("Expected weldtorchholder without an inline value")
  }
  const props: Record<string, unknown> = { fn: "weldtorchholder" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for weldtorchholder`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "saddles") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "saddles")) {
        throw new Error("Duplicate weldtorchholder saddles")
      }
      props.saddles = parseGearInteger(tokenArg, "saddles")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate weldtorchholder mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "vangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "vGrooveAngle")) {
        throw new Error("Duplicate weldtorchholder vangle")
      }
      props.vGrooveAngle = parseGearAngle(tokenArg, "vangle")
    } else if (tokenName === "angle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "tiltAngle")) {
        throw new Error("Duplicate weldtorchholder angle")
      }
      props.tiltAngle = parseGearAngle(tokenArg, "angle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate weldtorchholder property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown weldtorchholder token "${token}"`)
    }
  }
  return weldTorchHolderModelDefinitionSchema.parse(props)
}
