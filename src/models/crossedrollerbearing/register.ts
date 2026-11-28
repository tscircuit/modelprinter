import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCrossedRollerBearingModelString } from "./parse-model-string"
import { crossedRollerBearingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "crossedrollerbearing",
  schema: crossedRollerBearingModelDefinitionSchema,
  parse: parseCrossedRollerBearingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
