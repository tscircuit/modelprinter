import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCoilCradleModelString } from "./parse-model-string"
import { coilCradleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "coilcradle",
  schema: coilCradleModelDefinitionSchema,
  parse: parseCoilCradleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
