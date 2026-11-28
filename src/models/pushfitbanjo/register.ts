import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitBanjoModelString } from "./parse-model-string"
import { pushFitBanjoModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitbanjo",
  schema: pushFitBanjoModelDefinitionSchema,
  parse: parsePushFitBanjoModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
