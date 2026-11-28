import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipeElbowModelString } from "./parse-model-string"
import { threadedPipeElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipeelbow",
  schema: threadedPipeElbowModelDefinitionSchema,
  parse: parseThreadedPipeElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
