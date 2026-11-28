import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseEyeBoltModelString } from "./parse-model-string"
import { eyeBoltModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "eyebolt",
  schema: eyeBoltModelDefinitionSchema,
  parse: parseEyeBoltModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
