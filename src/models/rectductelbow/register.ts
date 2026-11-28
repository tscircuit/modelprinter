import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRectDuctElbowModelString } from "./parse-model-string"
import { rectDuctElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rectductelbow",
  schema: rectDuctElbowModelDefinitionSchema,
  parse: parseRectDuctElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
