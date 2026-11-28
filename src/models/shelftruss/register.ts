import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShelfTrussModelString } from "./parse-model-string"
import { shelfTrussModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shelftruss",
  schema: shelfTrussModelDefinitionSchema,
  parse: parseShelfTrussModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
