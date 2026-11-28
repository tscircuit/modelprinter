import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseAnchorPlateModelString } from "./parse-model-string"
import { anchorPlateModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "anchorplate",
  schema: anchorPlateModelDefinitionSchema,
  parse: parseAnchorPlateModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
