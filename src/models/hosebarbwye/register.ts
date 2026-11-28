import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbWyeModelString } from "./parse-model-string"
import { hoseBarbWyeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbwye",
  schema: hoseBarbWyeModelDefinitionSchema,
  parse: parseHoseBarbWyeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
