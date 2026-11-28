import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePneumaticFootValveModelString } from "./parse-model-string"
import { pneumaticFootValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pneumaticfootvalve",
  schema: pneumaticFootValveModelDefinitionSchema,
  parse: parsePneumaticFootValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
