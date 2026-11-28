import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolpostRiserModelString } from "./parse-model-string"
import { toolpostRiserModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolpostriser",
  schema: toolpostRiserModelDefinitionSchema,
  parse: parseToolpostRiserModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
