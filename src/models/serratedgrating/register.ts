import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSerratedGratingModelString } from "./parse-model-string"
import { serratedGratingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "serratedgrating",
  schema: serratedGratingModelDefinitionSchema,
  parse: parseSerratedGratingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
