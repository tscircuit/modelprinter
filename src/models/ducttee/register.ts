import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctTeeModelString } from "./parse-model-string"
import { ductTeeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ducttee",
  schema: ductTeeModelDefinitionSchema,
  parse: parseDuctTeeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
