import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitElbowModelString } from "./parse-model-string"
import { pushFitElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfitelbow",
  schema: pushFitElbowModelDefinitionSchema,
  parse: parsePushFitElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
