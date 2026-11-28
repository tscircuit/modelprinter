import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitCrossModelString } from "./parse-model-string"
import { pushFitCrossModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitcross",
  schema: pushFitCrossModelDefinitionSchema,
  parse: parsePushFitCrossModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
