import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbAdapterModelString } from "./parse-model-string"
import { hoseBarbAdapterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbadapter",
  schema: hoseBarbAdapterModelDefinitionSchema,
  parse: parseHoseBarbAdapterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
