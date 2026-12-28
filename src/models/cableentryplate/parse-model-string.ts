import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cableEntryPlateModelDefinitionSchema } from "./schema"

const fields = {
  w: "width",
  h: "height",
  t: "thickness",
  flange: "flangeWidth",
  apertures: "apertureCount",
  id: "apertureDiameter",
  grid: "gridPitch",
  rows: "rows",
  hole: "holeDiameter",
  hp: "holePitch",
} as const

export function parseCableEntryPlateModelParams(raw: RawModelprinterParams) {
  const [family, ...tokens] = splitModelStringTokens(raw.string)
  if (raw.fn !== "cableentryplate" || family?.toLowerCase() !== raw.fn)
    throw new Error("Expected cableentryplate without an inline value")

  const props: Record<string, unknown> = { fn: raw.fn }
  for (const token of tokens) {
    const match = /^([a-z]+)(.*)$/i.exec(token)
    const key = match?.[1]?.toLowerCase()
    const value = match?.[2]
    if (!key || !Object.hasOwn(fields, key) || !value)
      throw new Error(`Invalid cableentryplate token "${token}"`)
    const field = fields[key as keyof typeof fields]
    if (Object.hasOwn(props, field))
      throw new Error(`Duplicate cableentryplate token "${key}"`)

    if (field === "apertureCount" || field === "rows") {
      if (!/^\d+$/.test(value))
        throw new Error(`${key} requires a unitless integer`)
      props[field] = Number(value)
    } else if (field === "gridPitch" || field === "holePitch") {
      const pair = /^\(([^,()]+),([^,()]+)\)$/.exec(value)
      if (!pair)
        throw new Error(`${key} requires two lengths, e.g. ${key}(20mm,15mm)`)
      props[field] = [pair[1], pair[2]]
    } else {
      props[field] = value
    }
  }
  return cableEntryPlateModelDefinitionSchema.parse(props)
}
