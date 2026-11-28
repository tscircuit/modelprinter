import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseScaffoldPutlogCouplerModelString } from "./parse-model-string"
import { scaffoldPutlogCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "scaffoldputlogcoupler",
  schema: scaffoldPutlogCouplerModelDefinitionSchema,
  parse: parseScaffoldPutlogCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
