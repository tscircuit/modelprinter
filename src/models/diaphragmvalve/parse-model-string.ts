import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { diaphragmValveModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  l: "bodyLength",
  handwheelod: "handwheelDiameter",
  spigotod: "spigotOuterDiameter",
  bonnetw: "bonnetWidth",
  h: "overallHeight",
} as const

export function parseDiaphragmValveModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "diaphragmvalve" ||
    tokens[0]?.toLowerCase() !== "diaphragmvalve"
  ) {
    throw new Error("Expected diaphragmvalve without an inline value")
  }
  const props: Record<string, unknown> = { fn: "diaphragmvalve" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for diaphragmvalve`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "weirbody") {
      if (Object.hasOwn(props, "weirBody")) {
        throw new Error("Duplicate diaphragmvalve weirbody flag")
      }
      props.weirBody = true
      continue
    }
    if (lower === "inline") {
      if (Object.hasOwn(props, "inlineMount")) {
        throw new Error("Duplicate diaphragmvalve inline flag")
      }
      props.inlineMount = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate diaphragmvalve property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown diaphragmvalve token "${token}"`)
    }
  }
  return diaphragmValveModelDefinitionSchema.parse(props)
}
