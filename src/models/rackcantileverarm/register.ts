import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackCantileverArmModelString } from "./parse-model-string"
import { rackCantileverArmModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackcantileverarm",
  schema: rackCantileverArmModelDefinitionSchema,
  parse: parseRackCantileverArmModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
