import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSerratedLocatorBlockModelString } from "./parse-model-string"
import { serratedLocatorBlockModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "serratedlocatorblock",
  schema: serratedLocatorBlockModelDefinitionSchema,
  parse: parseSerratedLocatorBlockModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
