import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseShellMillArborMetricSize } from "./normalize"
import { shellMillArborModelDefinitionSchema } from "./schema"

const lengths = {
  shank: "shankDiameter",
  shankl: "shankLength",
  l: "length",
  pilot: "pilotDiameter",
  pilotl: "pilotLength",
  flange: "flangeDiameter",
  flanget: "flangeThickness",
  keyw: "keyWidth",
  keyh: "keyHeight",
  keyl: "keyLength",
} as const

export function parseShellMillArborModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "shellmillarbor" ||
    tokens[0]?.toLowerCase() !== "shellmillarbor"
  ) {
    throw new Error("Expected shellmillarbor without an inline value")
  }
  const props: Record<string, unknown> = { fn: "shellmillarbor" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for shellmillarbor`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "m") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "retainingThreadDiameter")) {
        throw new Error("Duplicate shellmillarbor m")
      }
      props.retainingThreadDiameter = parseShellMillArborMetricSize(tokenArg)
    } else if (tokenName === "keys") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "keys")) {
        throw new Error("Duplicate shellmillarbor keys")
      }
      props.keys = parseGearInteger(tokenArg, "keys")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate shellmillarbor property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown shellmillarbor token "${token}"`)
    }
  }
  return shellMillArborModelDefinitionSchema.parse(props)
}
