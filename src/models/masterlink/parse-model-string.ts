import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { masterLinkModelDefinitionSchema } from "./schema"

const lengths = {
  outerl: "outerLength",
  outerw: "outerWidth",
  stock: "stockDiameter",
} as const

export function parseMasterLinkModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "masterlink" || tokens[0]?.toLowerCase() !== "masterlink") {
    throw new Error("Expected masterlink without an inline value")
  }
  const props: Record<string, unknown> = { fn: "masterlink" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for masterlink`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "racetrack") {
      if (Object.hasOwn(props, "racetrack")) {
        throw new Error("Duplicate masterlink racetrack flag")
      }
      props.racetrack = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate masterlink property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown masterlink token "${token}"`)
    }
  }
  return masterLinkModelDefinitionSchema.parse(props)
}
