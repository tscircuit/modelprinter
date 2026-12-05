import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTaperedRollerBearingModelParams } from "./parse-model-string"
import { taperedRollerBearingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "taperedrollerbearing",
  schema: taperedRollerBearingModelDefinitionSchema,
  parse: parseTaperedRollerBearingModelParams,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
