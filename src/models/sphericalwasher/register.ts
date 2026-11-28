import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSphericalWasherModelString } from "./parse-model-string"
import { sphericalWasherModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "sphericalwasher",
  schema: sphericalWasherModelDefinitionSchema,
  parse: parseSphericalWasherModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
