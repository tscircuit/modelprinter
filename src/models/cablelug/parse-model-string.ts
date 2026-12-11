import type { RawModelprinterParams } from "../../parse-model-string"
import { splitModelStringTokens } from "../../split-model-string-tokens"
import { cableLugModelDefinitionSchema } from "./schema"

const lengths = {
  barrelid: "barrelInsideDiameter",
  barrelod: "barrelOutsideDiameter",
  barrell: "barrelLength",
  palml: "palmLength",
  palmw: "palmWidth",
  palmt: "palmThickness",
  hole: "holeDiameter",
  holeoffset: "holeOffset",
} as const

export function parseCableLugModelParams(raw: RawModelprinterParams) {
  const [root, ...tokens] = splitModelStringTokens(raw.string.toLowerCase())
  if (raw.fn !== "cablelug" || root !== "cablelug")
    throw new Error("Expected an unadorned cablelug function")

  const props: Record<string, unknown> = { fn: "cablelug" }
  for (const token of tokens) {
    if (token === "ringcrimp" || token === "type(ringcrimp)") {
      if ("ringCrimp" in props) throw new Error("Duplicate ringcrimp selector")
      props.ringCrimp = true
      continue
    }
    const match = /^([a-z]+)(.*)$/.exec(token)
    if (!match || !match[1] || !Object.hasOwn(lengths, match[1]))
      throw new Error(`Unknown cablelug token "${token}"`)
    const property = lengths[match[1] as keyof typeof lengths]
    if (Object.hasOwn(props, property))
      throw new Error(`Duplicate cablelug property "${property}"`)
    props[property] = match[2]
  }
  return cableLugModelDefinitionSchema.parse(props)
}
