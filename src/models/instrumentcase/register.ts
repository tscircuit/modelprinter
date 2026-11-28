import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseInstrumentCaseModelString } from "./parse-model-string"
import { instrumentCaseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "instrumentcase",
  schema: instrumentCaseModelDefinitionSchema,
  parse: parseInstrumentCaseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
