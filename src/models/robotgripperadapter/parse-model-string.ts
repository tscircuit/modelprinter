import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { robotGripperAdapterModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  h: "height",
  based: "baseDiameter",
  baset: "baseThickness",
  basepilotmale: "basePilotDiameter",
  piloth: "pilotHeight",
  basepcd: "baseBoltCircleDiameter",
  basehole: "baseHoleDiameter",
  gap: "forkGap",
  eart: "earThickness",
  earbore: "earBoreDiameter",
  earpitch: "earHolePitch",
} as const

export function parseRobotGripperAdapterModelString(
  raw: RawModelprinterParams,
) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "robotgripperadapter" ||
    tokens[0]?.toLowerCase() !== "robotgripperadapter"
  ) {
    throw new Error("Expected robotgripperadapter without an inline value")
  }
  const props: Record<string, unknown> = { fn: "robotgripperadapter" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for robotgripperadapter`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "baseholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "baseHoles")) {
        throw new Error("Duplicate robotgripperadapter baseholes")
      }
      props.baseHoles = parseGearInteger(tokenArg, "baseholes")
    } else if (tokenName === "earholes") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "earHoles")) {
        throw new Error("Duplicate robotgripperadapter earholes")
      }
      props.earHoles = parseGearInteger(tokenArg, "earholes")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate robotgripperadapter property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown robotgripperadapter token "${token}"`)
    }
  }
  return robotGripperAdapterModelDefinitionSchema.parse(props)
}
