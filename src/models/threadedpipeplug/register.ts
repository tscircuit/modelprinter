import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipePlugModelString } from "./parse-model-string"
import { threadedPipePlugModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipeplug",
  schema: threadedPipePlugModelDefinitionSchema,
  parse: parseThreadedPipePlugModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
