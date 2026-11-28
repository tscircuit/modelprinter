import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCompressionUnionModelString } from "./parse-model-string"
import { compressionUnionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "compressionunion",
  schema: compressionUnionModelDefinitionSchema,
  parse: parseCompressionUnionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
