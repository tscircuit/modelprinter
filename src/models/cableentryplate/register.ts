import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCableEntryPlateModelParams } from "./parse-model-string"
import { cableEntryPlateModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cableentryplate",
  schema: cableEntryPlateModelDefinitionSchema,
  parse: parseCableEntryPlateModelParams,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
