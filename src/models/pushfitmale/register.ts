import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitMaleModelString } from "./parse-model-string"
import { pushFitMaleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitmale",
  schema: pushFitMaleModelDefinitionSchema,
  parse: parsePushFitMaleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
