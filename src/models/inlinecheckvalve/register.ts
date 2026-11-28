import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseInlineCheckValveModelString } from "./parse-model-string"
import { inlineCheckValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "inlinecheckvalve",
  schema: inlineCheckValveModelDefinitionSchema,
  parse: parseInlineCheckValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
