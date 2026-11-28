import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { quickChangeToolPostModelDefinitionSchema } from "./schema"

const lengths = {
  basew: "baseWidth",
  based: "baseDepth",
  h: "height",
  centerbore: "centerBoreDiameter",
  dovetailw: "dovetailWidth",
  dovetailh: "dovetailHeight",
  holderw: "holderWidth",
  holderh: "holderHeight",
  holderl: "holderLength",
} as const

export function parseQuickChangeToolPostModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "quickchangetoolpost" ||
    tokens[0]?.toLowerCase() !== "quickchangetoolpost"
  ) {
    throw new Error("Expected quickchangetoolpost without an inline value")
  }
  const props: Record<string, unknown> = { fn: "quickchangetoolpost" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for quickchangetoolpost`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "dovetailangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "dovetailAngle")) {
        throw new Error("Duplicate quickchangetoolpost dovetailangle")
      }
      props.dovetailAngle = parseGearAngle(tokenArg, "dovetailangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate quickchangetoolpost property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown quickchangetoolpost token "${token}"`)
    }
  }
  return quickChangeToolPostModelDefinitionSchema.parse(props)
}
