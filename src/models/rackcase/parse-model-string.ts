import { parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { rackCaseModelDefinitionSchema } from "./schema"

const lengths = {
  w: "panelSpanWidth",
  bodyw: "chassisBodyWidth",
  d: "chassisDepth",
  h: "panelHeight",
  unit: "rackUnitPitch",
  t: "sheetThickness",
  hole: "earHoleDiameter",
} as const

const selectors = {
  interface: "rackInterfaceStandard",
  ears: "earPosition",
} as const

export function parseRackCaseModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "rackcase" || tokens[0]?.toLowerCase() !== "rackcase") {
    throw new Error("Expected rackcase without an inline argument")
  }
  const props: Record<string, unknown> = { fn: "rackcase" }
  for (const token of tokens.slice(1)) {
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "hp") {
      const tupleMatch = tokenArg.match(/^\(([^(),]+),([^(),]+)\)$/)
      if (!tupleMatch?.[1] || !tupleMatch[2]) {
        throw new Error(
          `Token "hp" requires two parenthesized lengths in "${token}"`,
        )
      }
      if (Object.hasOwn(props, "earHolePitch")) {
        throw new Error("Duplicate rackcase hp")
      }
      props.earHolePitch = [tupleMatch[1].trim(), tupleMatch[2].trim()]
    } else if (tokenName in selectors) {
      const selectorMatch = tokenArg.match(/^\(([^(),]+)\)$/)
      if (!selectorMatch?.[1]) {
        throw new Error(
          `Token "${tokenName}" requires a parenthesized selector in "${token}"`,
        )
      }
      const property = selectors[tokenName as keyof typeof selectors]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackcase property "${property}"`)
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate rackcase property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown rackcase token "${token}"`)
    }
  }
  return rackCaseModelDefinitionSchema.parse(props)
}
