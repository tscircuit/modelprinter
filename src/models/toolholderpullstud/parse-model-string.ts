import { parseGearAngle, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseToolholderPullStudMetricSize } from "./normalize"
import { toolholderPullStudModelDefinitionSchema } from "./schema"

const lengths = {
  threadl: "threadLength",
  l: "length",
  headd: "headDiameter",
  headh: "headHeight",
  neckd: "neckDiameter",
  neckl: "neckLength",
  shoulder: "shoulderDiameter",
} as const

export function parseToolholderPullStudModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toolholderpullstud" ||
    tokens[0]?.toLowerCase() !== "toolholderpullstud"
  ) {
    throw new Error("Expected toolholderpullstud without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toolholderpullstud" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toolholderpullstud`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "threadDiameter")) {
        throw new Error("Duplicate toolholderpullstud m")
      }
      props.threadDiameter = parseToolholderPullStudMetricSize(tokenArg)
    } else if (tokenName === "headangle") {
      if (!tokenArg) throw new Error(`Missing angle in "${token}"`)
      if (Object.hasOwn(props, "headAngle")) {
        throw new Error("Duplicate toolholderpullstud headangle")
      }
      props.headAngle = parseGearAngle(tokenArg, "headangle")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toolholderpullstud property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toolholderpullstud token "${token}"`)
    }
  }
  return toolholderPullStudModelDefinitionSchema.parse(props)
}
