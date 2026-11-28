import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseVentHoodModelString } from "./parse-model-string"
import { ventHoodModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "venthood",
  schema: ventHoodModelDefinitionSchema,
  parse: parseVentHoodModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
