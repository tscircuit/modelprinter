import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseStrapClampHeelModelString } from "./parse-model-string"
import { strapClampHeelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "strapclampheel",
  schema: strapClampHeelModelDefinitionSchema,
  parse: parseStrapClampHeelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
