import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeReducerBushingModelString } from "./parse-model-string"
import { pipeReducerBushingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipereducerbushing",
  schema: pipeReducerBushingModelDefinitionSchema,
  parse: parsePipeReducerBushingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
