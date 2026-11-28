import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTSlotReducingPlateModelString } from "./parse-model-string"
import { tSlotReducingPlateModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tslotreducingplate",
  schema: tSlotReducingPlateModelDefinitionSchema,
  parse: parseTSlotReducingPlateModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
