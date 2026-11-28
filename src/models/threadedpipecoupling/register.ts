import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseThreadedPipeCouplingModelString } from "./parse-model-string"
import { threadedPipeCouplingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "threadedpipecoupling",
  schema: threadedPipeCouplingModelDefinitionSchema,
  parse: parseThreadedPipeCouplingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
