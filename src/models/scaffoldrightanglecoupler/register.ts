import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseScaffoldRightAngleCouplerModelString } from "./parse-model-string"
import { scaffoldRightAngleCouplerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "scaffoldrightanglecoupler",
  schema: scaffoldRightAngleCouplerModelDefinitionSchema,
  parse: parseScaffoldRightAngleCouplerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
