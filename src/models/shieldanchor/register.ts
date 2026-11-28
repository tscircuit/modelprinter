import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShieldAnchorModelString } from "./parse-model-string"
import { shieldAnchorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shieldanchor",
  schema: shieldAnchorModelDefinitionSchema,
  parse: parseShieldAnchorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
