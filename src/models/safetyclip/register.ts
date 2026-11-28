import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSafetyClipModelString } from "./parse-model-string"
import { safetyClipModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "safetyclip",
  schema: safetyClipModelDefinitionSchema,
  parse: parseSafetyClipModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
