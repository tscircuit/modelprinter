import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDrumGripModelString } from "./parse-model-string"
import { drumGripModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "drumgrip",
  schema: drumGripModelDefinitionSchema,
  parse: parseDrumGripModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
