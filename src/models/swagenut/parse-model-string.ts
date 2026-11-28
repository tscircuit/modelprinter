import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { swageNutModelDefinitionSchema } from "./schema"

const lengths = {
  threadd: "threadDiameter",
  bodyod: "bodyOuterDiameter",
  bodyh: "bodyHeight",
  neckod: "neckOuterDiameter",
  neckl: "neckLength",
  neckid: "neckInnerDiameter",
  flangeod: "flangeOuterDiameter",
  flangeh: "flangeHeight",
} as const

export function parseSwageNutModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "swagenut" || tokens[0]?.toLowerCase() !== "swagenut") {
    throw new Error("Expected swagenut without an inline value")
  }
  const props: Record<string, unknown> = { fn: "swagenut" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for swagenut`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "unset") {
      if (Object.hasOwn(props, "unset")) {
        throw new Error("Duplicate swagenut unset flag")
      }
      props.unset = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate swagenut property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown swagenut token "${token}"`)
    }
  }
  return swageNutModelDefinitionSchema.parse(props)
}
