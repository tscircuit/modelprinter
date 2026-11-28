import { parseGearInteger, parseGearToken } from "../../gear-parameter-schemas"
import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { parseZeroPointClampMetricSize } from "./normalize"
import { zeroPointClampModelDefinitionSchema } from "./schema"

const lengths = {
  od: "outerDiameter",
  h: "height",
  socket: "socketDiameter",
  socketdepth: "socketDepth",
  flange: "flangeDiameter",
  flanget: "flangeThickness",
  hole: "holeDiameter",
  pcd: "boltCircleDiameter",
  portz: "portZ",
  balld: "ballDiameter",
  ballpcd: "ballCircleDiameter",
} as const

export function parseZeroPointClampModelString(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (
    raw.fn !== "zeropointclamp" ||
    tokens[0]?.toLowerCase() !== "zeropointclamp"
  ) {
    throw new Error("Expected zeropointclamp without an inline value")
  }
  const props: Record<string, unknown> = { fn: "zeropointclamp" }
  for (const token of tokens.slice(1)) {
    if (token.includes("(") || token.includes(")")) {
      throw new Error(
        `Parenthesized selector "${token}" is not supported for zeropointclamp`,
      )
    }
    const [tokenName, tokenArg] = parseGearToken(token)
    if (tokenName === "portm") {
      if (!tokenArg) throw new Error(`Missing metric size in "${token}"`)
      if (Object.hasOwn(props, "portThreadDiameter")) {
        throw new Error("Duplicate zeropointclamp portm")
      }
      props.portThreadDiameter = parseZeroPointClampMetricSize(tokenArg)
    } else if (tokenName === "mounts") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "mounts")) {
        throw new Error("Duplicate zeropointclamp mounts")
      }
      props.mounts = parseGearInteger(tokenArg, "mounts")
    } else if (tokenName === "ballpockets") {
      if (!tokenArg) throw new Error(`Missing integer in "${token}"`)
      if (Object.hasOwn(props, "ballPockets")) {
        throw new Error("Duplicate zeropointclamp ballpockets")
      }
      props.ballPockets = parseGearInteger(tokenArg, "ballpockets")
    } else if (tokenName in lengths) {
      if (!tokenArg) throw new Error(`Missing length value in "${token}"`)
      const property = lengths[tokenName as keyof typeof lengths]
      if (Object.hasOwn(props, property)) {
        throw new Error(`Duplicate zeropointclamp property "${property}"`)
      }
      props[property] = tokenArg
    } else {
      throw new Error(`Unknown zeropointclamp token "${token}"`)
    }
  }
  return zeroPointClampModelDefinitionSchema.parse(props)
}
