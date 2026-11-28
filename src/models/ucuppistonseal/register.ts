import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseUCupPistonSealModelString } from "./parse-model-string"
import { uCupPistonSealModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ucuppistonseal",
  schema: uCupPistonSealModelDefinitionSchema,
  parse: parseUCupPistonSealModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
