import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMachineBedModelString } from "./parse-model-string"
import { machineBedModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "machinebed",
  schema: machineBedModelDefinitionSchema,
  parse: parseMachineBedModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
