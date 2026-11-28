import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToeboardClipModelString } from "./parse-model-string"
import { toeboardClipModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toeboardclip",
  schema: toeboardClipModelDefinitionSchema,
  parse: parseToeboardClipModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
