import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbCapModelString } from "./parse-model-string"
import { hoseBarbCapModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbcap",
  schema: hoseBarbCapModelDefinitionSchema,
  parse: parseHoseBarbCapModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
