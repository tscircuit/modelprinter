import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCartridgeMountModelString } from "./parse-model-string"
import { cartridgeMountModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cartridgemount",
  schema: cartridgeMountModelDefinitionSchema,
  parse: parseCartridgeMountModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
