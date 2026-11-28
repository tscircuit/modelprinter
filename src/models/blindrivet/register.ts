import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBlindRivetModelString } from "./parse-model-string"
import { blindRivetModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "blindrivet",
  schema: blindRivetModelDefinitionSchema,
  parse: parseBlindRivetModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
