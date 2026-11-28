import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolholderWedgeModelString } from "./parse-model-string"
import { toolholderWedgeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolholderwedge",
  schema: toolholderWedgeModelDefinitionSchema,
  parse: parseToolholderWedgeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
