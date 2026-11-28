import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCompressionMaleModelString } from "./parse-model-string"
import { compressionMaleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "compressionmale",
  schema: compressionMaleModelDefinitionSchema,
  parse: parseCompressionMaleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
