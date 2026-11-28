import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSpiralRingModelString } from "./parse-model-string"
import { spiralRingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "spiralring",
  schema: spiralRingModelDefinitionSchema,
  parse: parseSpiralRingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
