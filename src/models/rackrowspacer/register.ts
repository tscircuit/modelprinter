import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackRowSpacerModelString } from "./parse-model-string"
import { rackRowSpacerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackrowspacer",
  schema: rackRowSpacerModelDefinitionSchema,
  parse: parseRackRowSpacerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
