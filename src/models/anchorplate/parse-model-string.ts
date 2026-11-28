import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { anchorPlateModelDefinitionSchema } from "./schema"

const lengths = {
  w: "plateWidth",
  l: "plateLength",
  h: "plateThickness",
  studd: "studDiameter",
  studl: "studLength",
  studp: "studPitch",
  headod: "studHeadDiameter",
  headh: "studHeadHeight",
} as const

export function parseAnchorPlateModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "anchorplate" || tokens[0]?.toLowerCase() !== "anchorplate") {
    throw new Error("Expected anchorplate without an inline value")
  }
  const props: Record<string, unknown> = { fn: "anchorplate" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for anchorplate`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "squarelayout") {
      if (Object.hasOwn(props, "squareLayout")) {
        throw new Error("Duplicate anchorplate squarelayout flag")
      }
      props.squareLayout = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "studs") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "studs")) {
        throw new Error("Duplicate anchorplate studs")
      }
      props.studs = parseGearInteger(tokenArg, "studs")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate anchorplate property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown anchorplate token "${token}"`)
    }
  }
  return anchorPlateModelDefinitionSchema.parse(props)
}
