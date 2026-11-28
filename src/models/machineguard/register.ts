import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMachineGuardModelString } from "./parse-model-string"
import { machineGuardModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "machineguard",
  schema: machineGuardModelDefinitionSchema,
  parse: parseMachineGuardModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
