import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { pipeFlangeModelDefinitionSchema } from "./schema"

const lengths = {
  npt: "nominalPipeSize",
  od: "outerDiameter",
  t: "flangeThickness",
  boltcirc: "boltCircleDiameter",
  holed: "boltHoleDiameter",
} as const

const selectors = {
  end: "endConnection",
  face: "sealingFace",
  bore: "boreAlignment",
  profile: "plateProfile",
  threadstandard: "threadStandard",
  boltpattern: "boltPattern",
} as const

export function parsePipeFlangeModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "pipeflange" || tokens[0]?.toLowerCase() !== "pipeflange") {
    throw new Error("Expected pipeflange without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "pipeflange" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipeflange property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "holes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "holes")) {
        throw new Error("Duplicate pipeflange holes")
      }
      props.holes = parseGearInteger(tokenArg, "holes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate pipeflange property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown pipeflange token "${token}"`)
    }
  }
  return pipeFlangeModelDefinitionSchema.parse(props)
}
