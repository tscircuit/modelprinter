import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBeamCarriageModelString } from "./parse-model-string"
import { beamCarriageModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "beamcarriage",
  schema: beamCarriageModelDefinitionSchema,
  parse: parseBeamCarriageModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
