import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRackDrumCradleModelString } from "./parse-model-string"
import { rackDrumCradleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rackdrumcradle",
  schema: rackDrumCradleModelDefinitionSchema,
  parse: parseRackDrumCradleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
