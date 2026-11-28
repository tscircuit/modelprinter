import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShelfDividerModelString } from "./parse-model-string"
import { shelfDividerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shelfdivider",
  schema: shelfDividerModelDefinitionSchema,
  parse: parseShelfDividerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
