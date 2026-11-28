import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRotarySelectorModelString } from "./parse-model-string"
import { rotarySelectorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rotaryselector",
  schema: rotarySelectorModelDefinitionSchema,
  parse: parseRotarySelectorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
