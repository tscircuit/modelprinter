import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseInlineWaterFilterModelString } from "./parse-model-string"
import { inlineWaterFilterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "inlinewaterfilter",
  schema: inlineWaterFilterModelDefinitionSchema,
  parse: parseInlineWaterFilterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
