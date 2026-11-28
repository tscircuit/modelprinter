import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoistCeilingClevisModelString } from "./parse-model-string"
import { hoistCeilingClevisModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hoistceilingclevis",
  schema: hoistCeilingClevisModelDefinitionSchema,
  parse: parseHoistCeilingClevisModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
