import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctGrilleModelString } from "./parse-model-string"
import { ductGrilleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductgrille",
  schema: ductGrilleModelDefinitionSchema,
  parse: parseDuctGrilleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
