import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBraidedSleeveModelString } from "./parse-model-string"
import { braidedSleeveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "braidedsleeve",
  schema: braidedSleeveModelDefinitionSchema,
  parse: parseBraidedSleeveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
