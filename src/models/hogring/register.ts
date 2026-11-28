import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHogRingModelString } from "./parse-model-string"
import { hogRingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hogring",
  schema: hogRingModelDefinitionSchema,
  parse: parseHogRingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
