import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCartonFlowTrackModelString } from "./parse-model-string"
import { cartonFlowTrackModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cartonflowtrack",
  schema: cartonFlowTrackModelDefinitionSchema,
  parse: parseCartonFlowTrackModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
