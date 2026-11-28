import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctSaddleModelString } from "./parse-model-string"
import { ductSaddleModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductsaddle",
  schema: ductSaddleModelDefinitionSchema,
  parse: parseDuctSaddleModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
