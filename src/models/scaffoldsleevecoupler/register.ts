import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseScaffoldSleeveCouplerModelString } from "./parse-model-string"
import { scaffoldSleeveCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "scaffoldsleevecoupler",
  schema: scaffoldSleeveCouplerModelDefinitionSchema,
  parse: parseScaffoldSleeveCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
