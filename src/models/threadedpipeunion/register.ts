import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipeUnionModelString } from "./parse-model-string"
import { threadedPipeUnionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipeunion",
  schema: threadedPipeUnionModelDefinitionSchema,
  parse: parseThreadedPipeUnionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
