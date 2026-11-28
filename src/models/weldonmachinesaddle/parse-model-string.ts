import {
  parseGearAngle,
  parseGearInteger,
  parseGearToken,
} from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { weldonMachineSaddleModelDefinitionSchema } from "./schema"

const lengths = {
  tubeod: "tubeOuterDiameter",
  w: "axialWidth",
  t: "saddleThickness",
  earh: "earHeight",
  earw: "earWidth",
  eart: "earThickness",
  hole: "holeDiameter",
  earpitch: "earPitch",
  gussett: "gussetThickness",
} as const

export function parseWeldonMachineSaddleModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "weldonmachinesaddle" ||
    tokens[0]?.toLowerCase() !== "weldonmachinesaddle"
  ) {
    throw new Error("Expected weldonmachinesaddle without an inline value")
  }
  const props: Record<string, unknown> = { fn: "weldonmachinesaddle" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for weldonmachinesaddle`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "earholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "earHoles")) {
        throw new Error("Duplicate weldonmachinesaddle earholes")
      }
      props.earHoles = parseGearInteger(tokenArg, "earholes")
    } else if (tokenName === "wrapangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "wrapAngle")) {
        throw new Error("Duplicate weldonmachinesaddle wrapangle")
      }
      props.wrapAngle = parseGearAngle(tokenArg, "wrapangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate weldonmachinesaddle property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown weldonmachinesaddle token "${token}"`)
    }
  }
  return weldonMachineSaddleModelDefinitionSchema.parse(props)
}
