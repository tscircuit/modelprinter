import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { instrumentCaseModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  d: "depth",
  h: "height",
  wall: "wallThickness",
  corner: "outerCornerRadius",
  bezel: "frontBezelDepth",
  pcblips: "pcbGuideLipProjection",
} as const

const selectors = {
  lid: "lidClosureStyle",
} as const

export function parseInstrumentCaseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "instrumentcase" ||
    tokens[0]?.toLowerCase() !== "instrumentcase"
  ) {
    throw new Error("Expected instrumentcase without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "instrumentcase" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hp") {
      const tupleMatch = tokenArg.match(/^\(([^(),]+),([^(),]+)\)$/)
      if (!tupleMatch?.[1] || !tupleMatch[2]) {
        throw new Error(
          `Token "hp" requires two parenthesized lengths in "${token}"`,
        )
      }
      if (Object.hasOwn(props, "rearScrewPitch")) {
        throw new Error("Duplicate instrumentcase hp")
      }
      props.rearScrewPitch = [tupleMatch[1].trim(), tupleMatch[2].trim()]
    } else if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate instrumentcase property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "screws") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "screws")) {
        throw new Error("Duplicate instrumentcase screws")
      }
      props.screws = parseGearInteger(tokenArg, "screws")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate instrumentcase property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown instrumentcase token "${token}"`)
    }
  }
  return instrumentCaseModelDefinitionSchema.parse(props)
}
