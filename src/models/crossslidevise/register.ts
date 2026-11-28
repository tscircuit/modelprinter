import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCrossSlideViseModelString } from "./parse-model-string"
import { crossSlideViseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "crossslidevise",
  schema: crossSlideViseModelDefinitionSchema,
  parse: parseCrossSlideViseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
