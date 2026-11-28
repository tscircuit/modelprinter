import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipeCapModelString } from "./parse-model-string"
import { threadedPipeCapModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipecap",
  schema: threadedPipeCapModelDefinitionSchema,
  parse: parseThreadedPipeCapModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
