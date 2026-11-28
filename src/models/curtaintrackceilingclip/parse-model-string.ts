import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { curtainTrackCeilingClipModelDefinitionSchema } from "./schema"

const lengths = {
  trackw: "trackWidth",
  trackh: "trackHeight",
  clipw: "clipWidth",
  clipl: "clipLength",
  t: "thickness",
  returnlip: "returnLipWidth",
  tabh: "tabHeight",
  hole: "holeDiameter",
} as const

export function parseCurtainTrackCeilingClipModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "curtaintrackceilingclip" ||
    tokens[0]?.toLowerCase() !== "curtaintrackceilingclip"
  ) {
    throw new Error("Expected curtaintrackceilingclip without an inline value")
  }
  const props: Record<string, unknown> = { fn: "curtaintrackceilingclip" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for curtaintrackceilingclip`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate curtaintrackceilingclip property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown curtaintrackceilingclip token "${token}"`)
    }
  }
  return curtainTrackCeilingClipModelDefinitionSchema.parse(props)
}
