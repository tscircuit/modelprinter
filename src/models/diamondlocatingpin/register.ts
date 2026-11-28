import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDiamondLocatingPinModelString } from "./parse-model-string"
import { diamondLocatingPinModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "diamondlocatingpin",
  schema: diamondLocatingPinModelDefinitionSchema,
  parse: parseDiamondLocatingPinModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
