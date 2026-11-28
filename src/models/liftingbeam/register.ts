import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseLiftingBeamModelString } from "./parse-model-string"
import { liftingBeamModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "liftingbeam",
  schema: liftingBeamModelDefinitionSchema,
  parse: parseLiftingBeamModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
