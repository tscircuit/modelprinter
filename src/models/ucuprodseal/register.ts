import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseUCupRodSealModelString } from "./parse-model-string"
import { uCupRodSealModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ucuprodseal",
  schema: uCupRodSealModelDefinitionSchema,
  parse: parseUCupRodSealModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
