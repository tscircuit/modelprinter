import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDieHolderBlockModelString } from "./parse-model-string"
import { dieHolderBlockModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "dieholderblock",
  schema: dieHolderBlockModelDefinitionSchema,
  parse: parseDieHolderBlockModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
