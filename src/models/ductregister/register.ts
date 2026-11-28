import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctRegisterModelString } from "./parse-model-string"
import { ductRegisterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductregister",
  schema: ductRegisterModelDefinitionSchema,
  parse: parseDuctRegisterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
