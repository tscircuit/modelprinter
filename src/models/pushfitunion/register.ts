import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitUnionModelString } from "./parse-model-string"
import { pushFitUnionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitunion",
  schema: pushFitUnionModelDefinitionSchema,
  parse: parsePushFitUnionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
