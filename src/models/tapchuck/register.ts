import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTapChuckModelString } from "./parse-model-string"
import { tapChuckModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tapchuck",
  schema: tapChuckModelDefinitionSchema,
  parse: parseTapChuckModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
