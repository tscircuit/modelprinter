import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTBoltModelString } from "./parse-model-string"
import { tBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tbolt",
  schema: tBoltModelDefinitionSchema,
  parse: parseTBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
