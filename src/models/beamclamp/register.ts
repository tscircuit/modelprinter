import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBeamClampModelString } from "./parse-model-string"
import { beamClampModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "beamclamp",
  schema: beamClampModelDefinitionSchema,
  parse: parseBeamClampModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
