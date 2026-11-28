import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseChuckJawModelString } from "./parse-model-string"
import { chuckJawModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "chuckjaw",
  schema: chuckJawModelDefinitionSchema,
  parse: parseChuckJawModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
