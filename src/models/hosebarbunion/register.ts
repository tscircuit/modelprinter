import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbUnionModelString } from "./parse-model-string"
import { hoseBarbUnionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbunion",
  schema: hoseBarbUnionModelDefinitionSchema,
  parse: parseHoseBarbUnionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
