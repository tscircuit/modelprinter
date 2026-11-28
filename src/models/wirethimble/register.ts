import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWireThimbleModelString } from "./parse-model-string"
import { wireThimbleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "wirethimble",
  schema: wireThimbleModelDefinitionSchema,
  parse: parseWireThimbleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
