import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseUBoltModelString } from "./parse-model-string"
import { uBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ubolt",
  schema: uBoltModelDefinitionSchema,
  parse: parseUBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
