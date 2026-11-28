import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseNeedleValveModelString } from "./parse-model-string"
import { needleValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "needlevalve",
  schema: needleValveModelDefinitionSchema,
  parse: parseNeedleValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
