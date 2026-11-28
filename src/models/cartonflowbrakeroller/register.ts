import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCartonFlowBrakeRollerModelString } from "./parse-model-string"
import { cartonFlowBrakeRollerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cartonflowbrakeroller",
  schema: cartonFlowBrakeRollerModelDefinitionSchema,
  parse: parseCartonFlowBrakeRollerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
