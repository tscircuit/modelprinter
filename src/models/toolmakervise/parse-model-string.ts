import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { toolmakerViseModelDefinitionSchema } from "./schema"

const lengths = {
  jaww: "jawWidth",
  jawh: "jawHeight",
  open: "maxOpening",
  l: "length",
  w: "width",
  h: "height",
  mountgroovew: "mountGrooveWidth",
  mountgrooved: "mountGrooveDepth",
  mountz: "mountGrooveZ",
} as const

export function parseToolmakerViseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "toolmakervise" ||
    tokens[0]?.toLowerCase() !== "toolmakervise"
  ) {
    throw new Error("Expected toolmakervise without an inline value")
  }
  const props: Record<string, unknown> = { fn: "toolmakervise" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for toolmakervise`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate toolmakervise property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown toolmakervise token "${token}"`)
    }
  }
  return toolmakerViseModelDefinitionSchema.parse(props)
}
