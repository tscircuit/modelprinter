import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { ductGrilleModelDefinitionSchema } from "./schema"

const lengths = {
  facew: "faceWidth",
  faceh: "faceHeight",
  neckw: "neckWidth",
  neckh: "neckHeight",
  depth: "neckDepth",
  bart: "barThickness",
  pitch: "barPitch",
  hole: "holeDiameter",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseDuctGrilleModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "ductgrille" || tokens[0]?.toLowerCase() !== "ductgrille") {
    throw new Error("Expected ductgrille without an inline value")
  }
  const props: Record<string, unknown> = { fn: "ductgrille" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for ductgrille`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "bars") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "bars")) {
        throw new Error("Duplicate ductgrille bars")
      }
      props.bars = parseGearInteger(tokenArg, "bars")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate ductgrille mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate ductgrille property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown ductgrille token "${token}"`)
    }
  }
  return ductGrilleModelDefinitionSchema.parse(props)
}
