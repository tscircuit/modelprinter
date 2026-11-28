import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFlatWasherModelString } from "./parse-model-string"
import { flatWasherModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "flatwasher",
  schema: flatWasherModelDefinitionSchema,
  parse: parseFlatWasherModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
