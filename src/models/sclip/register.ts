import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSClipModelString } from "./parse-model-string"
import { sClipModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "sclip",
  schema: sClipModelDefinitionSchema,
  parse: parseSClipModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
