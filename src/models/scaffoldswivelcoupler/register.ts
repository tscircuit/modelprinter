import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseScaffoldSwivelCouplerModelString } from "./parse-model-string"
import { scaffoldSwivelCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "scaffoldswivelcoupler",
  schema: scaffoldSwivelCouplerModelDefinitionSchema,
  parse: parseScaffoldSwivelCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
