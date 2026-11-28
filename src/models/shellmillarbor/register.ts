import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShellMillArborModelString } from "./parse-model-string"
import { shellMillArborModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shellmillarbor",
  schema: shellMillArborModelDefinitionSchema,
  parse: parseShellMillArborModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
