import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseQuickPlugModelString } from "./parse-model-string"
import { hoseQuickPlugModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosequickplug",
  schema: hoseQuickPlugModelDefinitionSchema,
  parse: parseHoseQuickPlugModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
