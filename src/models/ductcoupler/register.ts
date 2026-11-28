import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctCouplerModelString } from "./parse-model-string"
import { ductCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductcoupler",
  schema: ductCouplerModelDefinitionSchema,
  parse: parseDuctCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
