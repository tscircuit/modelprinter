import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBarStockDividerModelString } from "./parse-model-string"
import { barStockDividerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "barstockdivider",
  schema: barStockDividerModelDefinitionSchema,
  parse: parseBarStockDividerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
