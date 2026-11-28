import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pipeGroovedTeeModelDefinitionSchema } from "./schema"

const lengths = {
  pipeod: "pipeOuterDiameter",
  span: "runSpan",
  groovew: "grooveWidth",
  grooved: "grooveDiameter",
  wall: "wallThickness",
} as const

export function parsePipeGroovedTeeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "pipegroovedtee" ||
    tokens[0]?.toLowerCase() !== "pipegroovedtee"
  ) {
    throw new Error("Expected pipegroovedtee without an inline value")
  }
  const props: Record<string, unknown> = { fn: "pipegroovedtee" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for pipegroovedtee`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "customgrooved") {
      if (Object.hasOwn(props, "customGrooved")) {
        throw new Error("Duplicate pipegroovedtee customgrooved flag")
      }
      props.customGrooved = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "branchangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "branchAngle")) {
        throw new Error("Duplicate pipegroovedtee branchangle")
      }
      props.branchAngle = parseGearAngle(tokenArg, "branchangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipegroovedtee property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pipegroovedtee token "${token}"`)
    }
  }
  return pipeGroovedTeeModelDefinitionSchema.parse(props)
}
