import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseExpandedMetalModelString } from "./parse-model-string"
import { expandedMetalModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "expandedmetal",
  schema: expandedMetalModelDefinitionSchema,
  parse: parseExpandedMetalModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
