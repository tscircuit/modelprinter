import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePinchValveModelString } from "./parse-model-string"
import { pinchValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pinchvalve",
  schema: pinchValveModelDefinitionSchema,
  parse: parsePinchValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
