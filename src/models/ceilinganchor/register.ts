import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCeilingAnchorModelString } from "./parse-model-string"
import { ceilingAnchorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ceilinganchor",
  schema: ceilingAnchorModelDefinitionSchema,
  parse: parseCeilingAnchorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
