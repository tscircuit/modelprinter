import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitBulkheadModelString } from "./parse-model-string"
import { pushFitBulkheadModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitbulkhead",
  schema: pushFitBulkheadModelDefinitionSchema,
  parse: parsePushFitBulkheadModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
