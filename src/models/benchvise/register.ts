import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBenchViseModelString } from "./parse-model-string"
import { benchViseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "benchvise",
  schema: benchViseModelDefinitionSchema,
  parse: parseBenchViseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
