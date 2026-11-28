import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBenchDogModelString } from "./parse-model-string"
import { benchDogModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "benchdog",
  schema: benchDogModelDefinitionSchema,
  parse: parseBenchDogModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
