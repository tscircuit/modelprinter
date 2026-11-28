import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCartonFlowLaneGuideModelString } from "./parse-model-string"
import { cartonFlowLaneGuideModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cartonflowlaneguide",
  schema: cartonFlowLaneGuideModelDefinitionSchema,
  parse: parseCartonFlowLaneGuideModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
