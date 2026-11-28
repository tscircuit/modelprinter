import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { bananaJackModelDefinitionSchema } from "./schema"

const lengths = {
  id: "boreDiameter",
  od: "headOuterDiameter",
  l: "overallLength",
  threadd: "mountThreadDiameter",
  threadpitch: "threadPitch",
} as const

export function parseBananaJackModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "bananajack" || tokens[0]?.toLowerCase() !== "bananajack") {
    throw new Error("Expected bananajack without an inline value")
  }
  const props: Record<string, unknown> = { fn: "bananajack" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for bananajack`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "panelmount") {
      if (Object.hasOwn(props, "panelMount")) {
        throw new Error("Duplicate bananajack panelmount flag")
      }
      props.panelMount = true
      continue
    }
    if (lower === "solderlug") {
      if (Object.hasOwn(props, "solderLug")) {
        throw new Error("Duplicate bananajack solderlug flag")
      }
      props.solderLug = true
      continue
    }
    if (lower === "axialentry") {
      if (Object.hasOwn(props, "axialEntry")) {
        throw new Error("Duplicate bananajack axialentry flag")
      }
      props.axialEntry = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate bananajack property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown bananajack token "${token}"`)
    }
  }
  return bananaJackModelDefinitionSchema.parse(props)
}
