import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { curtainTrackHangerModelDefinitionSchema } from "./schema"

const lengths = {
  insidew: "insideWidth",
  insideh: "insideHeight",
  w: "overallWidth",
  h: "overallHeight",
  t: "thickness",
  forkgap: "forkGap",
  eyehole: "eyeHoleDiameter",
  eyeod: "eyeOuterDiameter",
  eyet: "eyeThickness",
} as const

export function parseCurtainTrackHangerModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "curtaintrackhanger" ||
    tokens[0]?.toLowerCase() !== "curtaintrackhanger"
  ) {
    throw new Error("Expected curtaintrackhanger without an inline value")
  }
  const props: Record<string, unknown> = { fn: "curtaintrackhanger" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for curtaintrackhanger`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate curtaintrackhanger property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown curtaintrackhanger token "${token}"`)
    }
  }
  return curtainTrackHangerModelDefinitionSchema.parse(props)
}
