import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCarriageBoltModelString } from "./parse-model-string"
import { carriageBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "carriagebolt",
  schema: carriageBoltModelDefinitionSchema,
  parse: parseCarriageBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
