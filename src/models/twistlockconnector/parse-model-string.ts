import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { twistLockConnectorModelDefinitionSchema } from "./schema"

const lengths = {
  od: "bodyOuterDiameter",
  l: "overallLength",
  flangeod: "flangeOuterDiameter",
  flanget: "flangeThickness",
  hole: "mountHoleDiameter",
  pcd: "mountBoltCircle",
} as const

export function parseTwistLockConnectorModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "twistlockconnector" ||
    tokens[0]?.toLowerCase() !== "twistlockconnector"
  ) {
    throw new Error("Expected twistlockconnector without an inline value")
  }
  const props: Record<string, unknown> = { fn: "twistlockconnector" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for twistlockconnector`,
      )
    }
    const lower = token.toLowerCase()
    if (lower === "panelflange") {
      if (Object.hasOwn(props, "panelFlange")) {
        throw new Error("Duplicate twistlockconnector panelflange flag")
      }
      props.panelFlange = true
      continue
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "blades") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "blades")) {
        throw new Error("Duplicate twistlockconnector blades")
      }
      props.blades = parseGearInteger(tokenArg, "blades")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate twistlockconnector property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown twistlockconnector token "${token}"`)
    }
  }
  return twistLockConnectorModelDefinitionSchema.parse(props)
}
