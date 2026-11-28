import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { roundPneumaticCylinderModelDefinitionSchema } from "./schema"

const lengths = {
  bore: "boreDiameter",
  stroke: "strokeLength",
  bodyod: "barrelOuterDiameter",
  rodod: "pistonRodDiameter",
  eyeid: "rearEyeHoleDiameter",
  capl: "endCapLength",
  npt: "portPipeSize",
} as const

const selectors = {
  action: "cylinderAction",
  endcaps: "endCapConstruction",
  mount: "mountStyle",
  threadstandard: "threadStandard",
  portgender: "portGender",
  portlayout: "portLayout",
} as const

export function parseRoundPneumaticCylinderModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "roundpneumaticcylinder" ||
    tokens[0]?.toLowerCase() !== "roundpneumaticcylinder"
  ) {
    throw new Error(
      "Expected roundpneumaticcylinder without an inline argument",
    )
  }
  const props: Record<string, unknown> = { fn: "roundpneumaticcylinder" }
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
        throw new Error(
          `Duplicate roundpneumaticcylinder property "${property}"`,
        )
      }
      props[property] = selectorMatch[1].toLowerCase()
    } else if (tokenName === "ports") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "ports")) {
        throw new Error("Duplicate roundpneumaticcylinder ports")
      }
      props.ports = parseGearInteger(tokenArg, "ports")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(
          `Duplicate roundpneumaticcylinder property "${property}"`,
        )
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown roundpneumaticcylinder token "${token}"`)
    }
  }
  return roundPneumaticCylinderModelDefinitionSchema.parse(props)
}
