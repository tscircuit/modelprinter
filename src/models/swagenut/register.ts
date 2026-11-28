import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSwageNutModelString } from "./parse-model-string"
import { swageNutModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "swagenut",
  schema: swageNutModelDefinitionSchema,
  parse: parseSwageNutModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
