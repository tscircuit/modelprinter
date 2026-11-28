import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackCaseModelString } from "./parse-model-string"
import { rackCaseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackcase",
  schema: rackCaseModelDefinitionSchema,
  parse: parseRackCaseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
