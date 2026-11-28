import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { grabChainHookModelDefinitionSchema } from "./schema"

const lengths = {
  h: "overallHeight",
  w: "overallWidth",
  t: "bodyThickness",
  slot: "slotWidth",
  slotd: "slotDepth",
  bendr: "saddleBendRadius",
  eyeid: "eyeInnerDiameter",
  eyeod: "eyeOuterDiameter",
} as const

export function parseGrabChainHookModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "grabchainhook" ||
    tokens[0]?.toLowerCase() !== "grabchainhook"
  ) {
    throw new Error("Expected grabchainhook without an inline value")
  }
  const props: Record<string, unknown> = { fn: "grabchainhook" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for grabchainhook`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate grabchainhook property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown grabchainhook token "${token}"`)
    }
  }
  return grabChainHookModelDefinitionSchema.parse(props)
}
