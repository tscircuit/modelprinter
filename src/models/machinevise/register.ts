import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMachineViseModelString } from "./parse-model-string"
import { machineViseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "machinevise",
  schema: machineViseModelDefinitionSchema,
  parse: parseMachineViseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
