import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { tSlotParallelJoinerModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  d: "depth",
  saddlew: "saddleWidth",
  gap: "saddleGap",
  hole: "holeDiameter",
} as const

export function parseTSlotParallelJoinerModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "tslotparalleljoiner" ||
    tokens[0]?.toLowerCase() !== "tslotparalleljoiner"
  ) {
    throw new Error("Expected tslotparalleljoiner without an inline value")
  }
  const props: Record<string, unknown> = { fn: "tslotparalleljoiner" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for tslotparalleljoiner`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "saddles") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "saddles")) {
        throw new Error("Duplicate tslotparalleljoiner saddles")
      }
      props.saddles = parseGearInteger(tokenArg, "saddles")
    } else if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate tslotparalleljoiner holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate tslotparalleljoiner property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown tslotparalleljoiner token "${token}"`)
    }
  }
  return tSlotParallelJoinerModelDefinitionSchema.parse(props)
}
