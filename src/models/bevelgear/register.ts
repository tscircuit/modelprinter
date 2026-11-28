import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBevelGearModelString } from "./parse-model-string"
import { bevelGearModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "bevelgear",
  schema: bevelGearModelDefinitionSchema,
  parse: parseBevelGearModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
