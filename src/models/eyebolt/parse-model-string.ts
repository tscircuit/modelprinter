import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { eyeBoltModelDefinitionSchema } from "./schema"

const lengths = {
  m: "threadDiameter",
  l: "studLength",
  eyeid: "eyeInnerDiameter",
  eyewire: "eyeSectionDiameter",
  shoulderod: "shoulderOuterDiameter",
  shoulderh: "shoulderHeight",
} as const

const selectors = {
  spec: "spec",
  thread: "threadCoverage",
  eye: "eyeClosure",
  plane: "eyeOrientationPlane",
} as const

export function parseEyeBoltModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "eyebolt" || tokens[0]?.toLowerCase() !== "eyebolt") {
    throw new Error("Expected eyebolt without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "eyebolt" }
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
        throw new Error(`Duplicate eyebolt property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate eyebolt property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown eyebolt token "${token}"`)
    }
  }
  return eyeBoltModelDefinitionSchema.parse(props)
}
