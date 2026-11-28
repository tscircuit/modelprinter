import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rotarySelectorModelDefinitionSchema } from "./schema"

const lengths = {
  cutout: "panelCutoutDiameter",
  headod: "bezelOuterDiameter",
  l: "overallLength",
} as const

export function parseRotarySelectorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rotaryselector" ||
    tokens[0]?.toLowerCase() !== "rotaryselector"
  ) {
    throw new Error("Expected rotaryselector without an inline value")
  }
  const props: Record<string, unknown> = { fn: "rotaryselector" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for rotaryselector`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "pointerknob") {
      if (Object.hasOwn(props, "pointerKnob")) {
        throw new Error("Duplicate rotaryselector pointerknob flag")
      }
      props.pointerKnob = true
      continue
    }
    if (lower === "threadnut") {
      if (Object.hasOwn(props, "threadNutMount")) {
        throw new Error("Duplicate rotaryselector threadnut flag")
      }
      props.threadNutMount = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "positions") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "positions")) {
        throw new Error("Duplicate rotaryselector positions")
      }
      props.positions = parseGearInteger(tokenArg, "positions")
    } else if (tokenName === "throw") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "throwAngle")) {
        throw new Error("Duplicate rotaryselector throw")
      }
      props.throwAngle = parseGearAngle(tokenArg, "throw")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rotaryselector property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rotaryselector token "${token}"`)
    }
  }
  return rotarySelectorModelDefinitionSchema.parse(props)
}
