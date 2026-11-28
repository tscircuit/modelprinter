import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbReducerModelString } from "./parse-model-string"
import { hoseBarbReducerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbreducer",
  schema: hoseBarbReducerModelDefinitionSchema,
  parse: parseHoseBarbReducerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
