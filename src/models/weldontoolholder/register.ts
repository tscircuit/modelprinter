import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWeldonToolholderModelString } from "./parse-model-string"
import { weldonToolholderModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "weldontoolholder",
  schema: weldonToolholderModelDefinitionSchema,
  parse: parseWeldonToolholderModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
