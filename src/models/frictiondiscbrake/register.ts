import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFrictionDiscBrakeModelString } from "./parse-model-string"
import { frictionDiscBrakeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "frictiondiscbrake",
  schema: frictionDiscBrakeModelDefinitionSchema,
  parse: parseFrictionDiscBrakeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
