import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipeTeeModelString } from "./parse-model-string"
import { threadedPipeTeeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipetee",
  schema: threadedPipeTeeModelDefinitionSchema,
  parse: parseThreadedPipeTeeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
