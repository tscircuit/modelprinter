import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePipeViseModelString } from "./parse-model-string"
import { pipeViseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pipevise",
  schema: pipeViseModelDefinitionSchema,
  parse: parsePipeViseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}
