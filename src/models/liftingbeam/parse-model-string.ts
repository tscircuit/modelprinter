import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { liftingBeamModelDefinitionSchema } from "./schema"

const lengths = {
  span: "span",
  beamh: "beamHeight",
  beamw: "beamWidth",
  web: "webThickness",
  flange: "flangeThickness",
  upperhole: "upperHoleDiameter",
  lowerhole: "lowerHoleDiameter",
  lowerpitch: "lowerPitch",
  lugt: "lugThickness",
  lugh: "lugHeight",
} as const

export function parseLiftingBeamModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "liftingbeam" || tokens[0]?.toLowerCase() !== "liftingbeam") {
    throw new Error("Expected liftingbeam without an inline value")
  }
  const props: Record<string, unknown> = { fn: "liftingbeam" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for liftingbeam`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "lowerholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "lowerHoles")) {
        throw new Error("Duplicate liftingbeam lowerholes")
      }
      props.lowerHoles = parseGearInteger(tokenArg, "lowerholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate liftingbeam property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown liftingbeam token "${token}"`)
    }
  }
  return liftingBeamModelDefinitionSchema.parse(props)
}
