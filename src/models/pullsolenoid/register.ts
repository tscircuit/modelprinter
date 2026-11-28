import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePullSolenoidModelString } from "./parse-model-string"
import { pullSolenoidModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pullsolenoid",
  schema: pullSolenoidModelDefinitionSchema,
  parse: parsePullSolenoidModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
