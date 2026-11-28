import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShelfCrossBraceModelString } from "./parse-model-string"
import { shelfCrossBraceModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shelfcrossbrace",
  schema: shelfCrossBraceModelDefinitionSchema,
  parse: parseShelfCrossBraceModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
