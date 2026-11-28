import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePushCapModelString } from "./parse-model-string"
import { pushCapModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pushcap",
  schema: pushCapModelDefinitionSchema,
  parse: parsePushCapModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
