import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseExpandingMandrelModelString } from "./parse-model-string"
import { expandingMandrelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "expandingmandrel",
  schema: expandingMandrelModelDefinitionSchema,
  parse: parseExpandingMandrelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
