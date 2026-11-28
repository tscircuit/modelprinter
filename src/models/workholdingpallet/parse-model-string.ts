import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { workholdingPalletModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  t: "thickness",
  keyw: "keyWidth",
  keyh: "keyHeight",
  keyl: "keyLength",
  keypitch: "keyPitch",
  seatd: "seatDiameter",
  seatdepth: "seatDepth",
  pitchx: "pitchX",
  pitchy: "pitchY",
} as const

export function parseWorkholdingPalletModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "workholdingpallet" ||
    tokens[0]?.toLowerCase() !== "workholdingpallet"
  ) {
    throw new Error("Expected workholdingpallet without an inline value")
  }
  const props: Record<string, unknown> = { fn: "workholdingpallet" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for workholdingpallet`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "keys") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "keys")) {
        throw new Error("Duplicate workholdingpallet keys")
      }
      props.keys = parseGearInteger(tokenArg, "keys")
    } else if (tokenName === "seats") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "seats")) {
        throw new Error("Duplicate workholdingpallet seats")
      }
      props.seats = parseGearInteger(tokenArg, "seats")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate workholdingpallet property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown workholdingpallet token "${token}"`)
    }
  }
  return workholdingPalletModelDefinitionSchema.parse(props)
}
