import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDiaphragmValveModelString } from "./parse-model-string"
import { diaphragmValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "diaphragmvalve",
  schema: diaphragmValveModelDefinitionSchema,
  parse: parseDiaphragmValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
