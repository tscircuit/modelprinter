import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseLouverModelString } from "./parse-model-string"
import { louverModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "louver",
  schema: louverModelDefinitionSchema,
  parse: parseLouverModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
