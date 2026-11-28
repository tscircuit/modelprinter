import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushFitTeeModelString } from "./parse-model-string"
import { pushFitTeeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushfittee",
  schema: pushFitTeeModelDefinitionSchema,
  parse: parsePushFitTeeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
