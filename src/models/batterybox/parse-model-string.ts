import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { batteryBoxModelDefinitionSchema } from "./schema"

const lengths = {
  w: "width",
  width: "width",
  d: "depth",
  depth: "depth",
  h: "height",
  height: "height",
  wall: "wallThickness",
  wallthickness: "wallThickness",
  cellod: "cellDiameter",
  celldiameter: "cellDiameter",
  celll: "cellLength",
  celllength: "cellLength",
  hole: "holeDiameter",
  holed: "holeDiameter",
  holediameter: "holeDiameter",
  hp: "holePitch",
  holepitch: "holePitch",
} as const

export function parseBatteryBoxModelParams(raw: RawModelprinterParams) {
  const tokens = splitModelStringTokens(raw.string)
  if (raw.fn !== "batterybox" || tokens[0]?.toLowerCase() !== "batterybox") {
    throw new Error("Expected batterybox without an inline value")
  }
  const props: Record<string, unknown> = { fn: "batterybox" }
  for (const token of tokens.slice(1)) {
    const lower = token.toLowerCase()
    let property: string
    let value: unknown
    if (lower === "aaparallel2") {
      property = "aaParallelTwo"
      value = true
    } else if (lower === "slidinglid") {
      property = "slidingLid"
      value = true
    } else {
      const match = token.match(/^([a-z]+)(.*)$/i)
      const name = match?.[1]?.toLowerCase() ?? ""
      const rawValue = match?.[2] ?? ""
      if (name === "mounts" || name === "mountcount") {
        if (!/^\d+$/.test(rawValue)) {
          throw new Error(`Invalid batterybox mount count "${token}"`)
        }
        property = "mountCount"
        value = Number(rawValue)
      } else if (Object.hasOwn(lengths, name)) {
        if (!rawValue) {
          throw new Error(`Token "${name}" requires a length`)
        }
        property = lengths[name as keyof typeof lengths]
        value = rawValue
      } else {
        throw new Error(`Unknown batterybox token "${token}"`)
      }
    }
    if (Object.hasOwn(props, property)) {
      throw new Error(`Duplicate batterybox property "${property}"`)
    }
    props[property] = value
  }
  return batteryBoxModelDefinitionSchema.parse(props)
}
