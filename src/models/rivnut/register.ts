import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRivnutModelString } from "./parse-model-string"
import { rivnutModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rivnut",
  schema: rivnutModelDefinitionSchema,
  parse: parseRivnutModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
