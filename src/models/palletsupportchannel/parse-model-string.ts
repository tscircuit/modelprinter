import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { palletSupportChannelModelDefinitionSchema } from "./schema"

const lengths = {
  l: "length",
  w: "width",
  h: "height",
  t: "thickness",
  saddlew: "saddleWidth",
  saddled: "saddleDepth",
  saddlel: "saddleLength",
  hole: "holeDiameter",
  end: "endHoleOffset",
} as const

export function parsePalletSupportChannelModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "palletsupportchannel" ||
    tokens[0]?.toLowerCase() !== "palletsupportchannel"
  ) {
    throw new Error("Expected palletsupportchannel without an inline value")
  }
  const props: Record<string, unknown> = { fn: "palletsupportchannel" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for palletsupportchannel`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate palletsupportchannel holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate palletsupportchannel property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown palletsupportchannel token "${token}"`)
    }
  }
  return palletSupportChannelModelDefinitionSchema.parse(props)
}
