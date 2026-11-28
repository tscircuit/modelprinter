import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseClampBridgeModelString } from "./parse-model-string"
import { clampBridgeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "clampbridge",
  schema: clampBridgeModelDefinitionSchema,
  parse: parseClampBridgeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
