import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { dieHolderBlockModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  l: "length",
  seat: "dieSeatDiameter",
  seatdepth: "dieSeatDepth",
  backbore: "backBoreDiameter",
  retainerm: "retainerThread",
  keyw: "driveKeyWidth",
  keyd: "driveKeyDepth",
  hole: "mountHoleDiameter",
  pitchx: "mountPitchX",
  pitchy: "mountPitchY",
} as const

export function parseDieHolderBlockModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "dieholderblock" ||
    tokens[0]?.toLowerCase() !== "dieholderblock"
  ) {
    throw new Error("Expected dieholderblock without an inline value")
  }
  const props: Record<string, unknown> = { fn: "dieholderblock" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for dieholderblock`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "retainers") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "retainers")) {
        throw new Error("Duplicate dieholderblock retainers")
      }
      props.retainers = parseGearInteger(tokenArg, "retainers")
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate dieholderblock mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate dieholderblock property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown dieholderblock token "${token}"`)
    }
  }
  return dieHolderBlockModelDefinitionSchema.parse(props)
}
