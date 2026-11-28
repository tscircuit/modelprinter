import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseJAnchorBoltModelString } from "./parse-model-string"
import { jAnchorBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "janchorbolt",
  schema: jAnchorBoltModelDefinitionSchema,
  parse: parseJAnchorBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
