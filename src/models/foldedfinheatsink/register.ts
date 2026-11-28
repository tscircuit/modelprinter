import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFoldedFinHeatsinkModelString } from "./parse-model-string"
import { foldedFinHeatsinkModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "foldedfinheatsink",
  schema: foldedFinHeatsinkModelDefinitionSchema,
  parse: parseFoldedFinHeatsinkModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
