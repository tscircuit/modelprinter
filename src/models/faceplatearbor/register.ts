import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFaceplateArborModelString } from "./parse-model-string"
import { faceplateArborModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "faceplatearbor",
  schema: faceplateArborModelDefinitionSchema,
  parse: parseFaceplateArborModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
