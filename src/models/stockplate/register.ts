import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseStockPlateModelString } from "./parse-model-string"
import { stockPlateModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "stockplate",
  schema: stockPlateModelDefinitionSchema,
  parse: parseStockPlateModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
