import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRotaryTableModelString } from "./parse-model-string"
import { rotaryTableModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rotarytable",
  schema: rotaryTableModelDefinitionSchema,
  parse: parseRotaryTableModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
