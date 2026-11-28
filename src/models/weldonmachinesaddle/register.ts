import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWeldonMachineSaddleModelString } from "./parse-model-string"
import { weldonMachineSaddleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "weldonmachinesaddle",
  schema: weldonMachineSaddleModelDefinitionSchema,
  parse: parseWeldonMachineSaddleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
