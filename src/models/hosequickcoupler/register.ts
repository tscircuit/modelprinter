import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseQuickCouplerModelString } from "./parse-model-string"
import { hoseQuickCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosequickcoupler",
  schema: hoseQuickCouplerModelDefinitionSchema,
  parse: parseHoseQuickCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
