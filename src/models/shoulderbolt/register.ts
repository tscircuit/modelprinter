import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseShoulderBoltModelString } from "./parse-model-string"
import { shoulderBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "shoulderbolt",
  schema: shoulderBoltModelDefinitionSchema,
  parse: parseShoulderBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
