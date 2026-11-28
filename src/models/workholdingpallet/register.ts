import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWorkholdingPalletModelString } from "./parse-model-string"
import { workholdingPalletModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "workholdingpallet",
  schema: workholdingPalletModelDefinitionSchema,
  parse: parseWorkholdingPalletModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
