import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rollerSprocketModelDefinitionSchema } from "./schema"

const lengths = {
  pitch: "chainPitch",
  bore: "boreDiameter",
  toothw: "toothWorkingWidth",
  rollerd: "rollerDiameter",
  tipod: "tipOuterDiameter",
  rootod: "rootDiameter",
  keyw: "keywayWidth",
} as const

const selectors = {
  profile: "toothProfile",
  mount: "mountStyle",
} as const

export function parseRollerSprocketModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "rollersprocket" ||
    tokens[0]?.toLowerCase() !== "rollersprocket"
  ) {
    throw new Error("Expected rollersprocket without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "rollersprocket" }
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
        throw new Error(`Duplicate rollersprocket property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "teeth") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "teeth")) {
        throw new Error("Duplicate rollersprocket teeth")
      }
      props.teeth = parseGearInteger(tokenArg, "teeth")
    } else if (tokenName === "strands") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "strands")) {
        throw new Error("Duplicate rollersprocket strands")
      }
      props.strands = parseGearInteger(tokenArg, "strands")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rollersprocket property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rollersprocket token "${token}"`)
    }
  }
  return rollerSprocketModelDefinitionSchema.parse(props)
}
