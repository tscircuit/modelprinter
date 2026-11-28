import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctDamperModelString } from "./parse-model-string"
import { ductDamperModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductdamper",
  schema: ductDamperModelDefinitionSchema,
  parse: parseDuctDamperModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
