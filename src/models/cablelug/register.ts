import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCableLugModelParams } from "./parse-model-string"
import { cableLugModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cablelug",
  schema: cableLugModelDefinitionSchema,
  parse: parseCableLugModelParams,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
