import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctWyeModelString } from "./parse-model-string"
import { ductWyeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductwye",
  schema: ductWyeModelDefinitionSchema,
  parse: parseDuctWyeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
